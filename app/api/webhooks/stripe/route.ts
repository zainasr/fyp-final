import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { query, queryOne } from "@/lib/database";
// import logger from "@/lib/logger";

export const dynamic = "force-dynamic";

function textBodyToBuffer(text: string): Buffer {
  return Buffer.from(text || "", "utf-8");
}
const allowedDomains = [
  'livewebify.app',
  '.livewebify.app', // For subdomains
];

async function ensureProductNumericId(
  storeId: number,
  item: { product_id?: string; name: string; unit_amount: number }
) {
  if (item.product_id) {
    const existing = (await queryOne(
      "SELECT id FROM products WHERE store_id = ? AND product_id = ? LIMIT 1",
      [storeId, item.product_id]
    )) as any;
    if (existing?.id) return { id: existing.id as number, existed: true };
  }
  const generatedSku =
    item.product_id && String(item.product_id).trim().length > 0
      ? String(item.product_id)
      : `ext_${Date.now()}`;
  const price = (item.unit_amount || 0) / 100;
  const insert = (await query(
    "INSERT INTO products (store_id, product_id, name, description, price, image, category_id, in_stock, stock_quantity, sku, weight, dimensions, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
    [
      storeId,
      generatedSku,
      item.name,
      null,
      price,
      null,
      null,
      true,
      0,
      null,
      null,
      null,
    ]
  )) as any;
  return { id: insert.insertId as number, existed: false };
}

async function ensureStripePaymentMethodId(storeId: number) {
  const gateway = (await queryOne(
    "SELECT id FROM payment_gateways WHERE store_id = ? AND gateway_type = 'stripe' LIMIT 1",
    [storeId]
  )) as any;
  const gatewayId = gateway?.id || null;

  const existingMethod = (await queryOne(
    "SELECT id FROM payment_methods WHERE store_id = ? AND method_name = 'Stripe' LIMIT 1",
    [storeId]
  )) as any;
  if (existingMethod?.id)
    return { methodId: existingMethod.id as number, gatewayId };

  const insert = (await query(
    "INSERT INTO payment_methods (store_id, payment_gateway_id, method_name, method_type, gateway_method_id, is_active, requires_gateway, display_order, minimum_amount, maximum_amount, processing_fee_percentage, processing_fee_fixed, configuration, created_at, updated_at) VALUES (?, ?, 'Stripe', 'credit_card', NULL, TRUE, TRUE, 0, 0, NULL, 0, 0, NULL, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
    [storeId, gatewayId]
  )) as any;
  return { methodId: insert.insertId as number, gatewayId };
}

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripe();
    const sig = request.headers.get("stripe-signature");
    if (!sig) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }
    const domain = request.headers.get('host');
    if (!allowedDomains.some(allowed => domain?.endsWith(allowed))) {
      return NextResponse.json(
        { error: 'Invalid domain' },
        { status: 403 }
      );
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: "WEBHOOK secret not configured" },
        { status: 500 }
      );
    }

    const rawBody = await request.text();
    console.log("rawBody ->", rawBody);
    let event: any;
    try {
      event = stripe.webhooks.constructEvent(
        textBodyToBuffer(rawBody),
        sig,
        webhookSecret
      );
    } catch (err: any) {
      return NextResponse.json(
        { error: `Invalid signature: ${err.message}` },
        { status: 400 }
      );
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as any;
      const connectedAccountId = event.account as string | undefined;

      const storeId = Number(session.metadata?.store_id);
      let items: Array<{
        product_id?: string;
        quantity: number;
        unit_amount: number;
        name: string;
      }>;
      try {
        items = JSON.parse(session.metadata?.items || "[]");
      } catch {
        items = [];
      }

      if (!storeId || !Array.isArray(items) || items.length === 0) {
        return NextResponse.json({ received: true });
      }

      const email = session.customer_details?.email || null;
      let customerId: number | null = null;
      if (email) {
        const existing = (await queryOne(
          "SELECT id FROM customers WHERE store_id = ? AND email = ? LIMIT 1",
          [storeId, email]
        )) as any;
        if (existing) {
          customerId = existing.id;
        } else {
          const fullName = (session.customer_details?.name || "").trim();
          const nameParts = fullName.split(/\s+/).filter(Boolean);
          const firstName = nameParts[0] || "  ";
          const lastName = nameParts.slice(1).join(" ") || "  ";
          const result = (await query(
            "INSERT INTO customers (store_id, customer_id, first_name, last_name, email, is_active) VALUES (?, ?, ?, ?, ?, TRUE)",
            [storeId, email, firstName, lastName, email]
          )) as any;
          customerId = result.insertId;
        }
      }

      const subtotalCents = items.reduce(
        (acc, i) => acc + i.unit_amount * i.quantity,
        0
      );
      const subtotal = subtotalCents / 100;
      const totalCents =
        typeof session.amount_total === "number"
          ? session.amount_total
          : subtotalCents;
      const total = totalCents / 100;

      const orderNumber = `ORD-${Date.now()}`;
      const orderInsert = (await query(
        "INSERT INTO orders (store_id, order_number, customer_id, order_status, payment_status, subtotal, tax_amount, shipping_amount, discount_amount, total_amount, currency, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
        [
          storeId,
          orderNumber,
          customerId,
          "confirmed",
          "paid",
          subtotal,
          0,
          0,
          0,
          total,
          "USD",
        ]
      )) as any;
      const orderId = orderInsert.insertId as number;

      for (const i of items) {
        const unitPrice = i.unit_amount / 100;
        const totalPrice = unitPrice * i.quantity;
        const resolved = await ensureProductNumericId(storeId, i);
        await query(
          "INSERT INTO order_items (order_id, product_id, product_name, product_sku, quantity, unit_price, total_price, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
          [
            orderId,
            resolved.id,
            i.name,
            i.product_id || null,
            i.quantity,
            unitPrice,
            totalPrice,
          ]
        );
      }

      // Reduce inventory only for pre-existing products
      for (const i of items) {
        if (!i.product_id) continue;
        const product = (await queryOne(
          "SELECT id, stock_quantity FROM products WHERE store_id = ? AND product_id = ? LIMIT 1",
          [storeId, i.product_id]
        )) as any;
        if (product) {
          const before = product.stock_quantity || 0;
          const after = Math.max(0, before - i.quantity);
          await query(
            "UPDATE products SET stock_quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
            [after, product.id]
          );
          await query(
            "INSERT INTO inventory_transactions (product_id, transaction_type, quantity_change, quantity_before, quantity_after, reference_type, reference_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)",
            [
              product.id,
              "stock_out",
              -i.quantity,
              before,
              after,
              "order",
              orderId,
              "Auto-reduce on payment",
            ]
          );
        }
      }

      // Ensure a Stripe payment method exists and insert payment record
      const { methodId, gatewayId } = await ensureStripePaymentMethodId(
        storeId
      );
      const paymentIntentId = session.payment_intent as string | null;
      await query(
        "INSERT INTO order_payments (order_id, payment_method_id, payment_gateway_id, transaction_id, gateway_transaction_id, amount, currency, payment_status, gateway_status, net_amount, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)",
        [
          orderId,
          methodId,
          gatewayId,
          null,
          paymentIntentId,
          total,
          "USD",
          "completed",
          "succeeded",
          null,
        ]
      );

      return NextResponse.json({ received: true });
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Stripe webhook error", error);
    // logger.error('Stripe webhook error', {
    //   error,
    //   timestamp: new Date().toISOString(),
    //   headers: Object.fromEntries(request.headers),
    // });
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
