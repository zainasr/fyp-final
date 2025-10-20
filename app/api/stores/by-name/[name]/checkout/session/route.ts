import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/database";
import { getStripe } from "@/lib/stripe";

interface CartItemInput {
  name: string;
  quantity: number;
  unit_amount: number; // in cents
  image?: string;
  product_id?: string | number;
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name: storeName } = await params;
    const body = await request.json();
    const items = (body?.items || []) as CartItemInput[];

    if (!storeName) {
      return NextResponse.json(
        { error: "Store name is required" },
        { status: 400 }
      );
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items" }, { status: 400 });
    }

    // Resolve store id and stripe account
    const store = (await queryOne(
      "SELECT id, store_name FROM stores WHERE store_name = ? AND is_active = TRUE",
      [storeName]
    )) as any;
    if (!store) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 });
    }

    const gateway = (await queryOne(
      "SELECT configuration FROM payment_gateways WHERE store_id = ? AND gateway_type = 'stripe' LIMIT 1",
      [store.id]
    )) as any;
    if (!gateway) {
      return NextResponse.json(
        { error: "Stripe not connected for this store" },
        { status: 400 }
      );
    }

    let stripeAccountId: string | null = null;
    try {
      const cfg =
        typeof gateway.configuration === "string"
          ? JSON.parse(gateway.configuration)
          : gateway.configuration || {};
      stripeAccountId = cfg?.stripe_account_id || null;
    } catch {}

    if (!stripeAccountId) {
      return NextResponse.json(
        { error: "Stripe not connected for this store" },
        { status: 400 }
      );
    }

    const stripe = getStripe();

    // Map line items
    const line_items = items.map((item) => {
      const qty = Math.max(1, Math.floor(item.quantity || 1));
      const amount = Math.max(0, Math.floor(item.unit_amount));
      return {
        quantity: qty,
        price_data: {
          currency: "usd",
          unit_amount: amount,
          product_data: {
            name: item.name,
            images: item.image ? [item.image] : undefined,
            metadata: item.product_id
              ? { product_id: String(item.product_id) }
              : undefined,
          },
        },
      } as any;
    });

    const origin =
      request.headers.get("origin") ||
      (request.headers.get("x-forwarded-proto") && request.headers.get("host")
        ? `${request.headers.get("x-forwarded-proto")}://${request.headers.get(
            "host"
          )}`
        : process.env.APP_URL || "");

    const success_url = `${origin}/${storeName}/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancel_url = `${origin}/${storeName}/checkout/cancel`;

    // Compact items metadata for webhook (only what we need)
    const itemsMetadata = items.map((i) => ({
      product_id: i.product_id ? String(i.product_id) : undefined,
      quantity: Math.max(1, Math.floor(i.quantity || 1)),
      unit_amount: Math.max(0, Math.floor(i.unit_amount)),
      name: i.name,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url,
      cancel_url,
      payment_intent_data: {
        transfer_data: {
          destination: stripeAccountId,
        },
      },
      metadata: {
        store_id: String(store.id),
        store_name: storeName,
        items: JSON.stringify(itemsMetadata).slice(0, 5000),
      },
    });

    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
