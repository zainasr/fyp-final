import { NextRequest, NextResponse } from "next/server";
import { query, queryOne } from "@/lib/database";
import { getCurrentUser } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";

function buildReturnUrls(origin: string, storeId: number) {
  const base = origin || process.env.APP_URL || "";
  const returnUrl = `${base}/admin?tab=payments&store=${storeId}&connected=1`;
  const refreshUrl = `${base}/admin?tab=payments&store=${storeId}&refresh=1`;
  return { returnUrl, refreshUrl };
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resolved = await params;
    const storeId = parseInt(resolved.id, 10);
    if (Number.isNaN(storeId)) {
      return NextResponse.json({ error: "Invalid store id" }, { status: 400 });
    }

    const store = (await queryOne(
      "SELECT id, user_id, store_name FROM stores WHERE id = ?",
      [storeId]
    )) as any;
    if (!store || store.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const stripe = getStripe();

    // Check if we already have a stripe gateway row
    const existingGateway = (await queryOne(
      "SELECT id, configuration FROM payment_gateways WHERE store_id = ? AND gateway_type = 'stripe' LIMIT 1",
      [storeId]
    )) as any;

    let existingAccountId: string | null = null;
    if (existingGateway) {
      try {
        const cfg =
          typeof existingGateway.configuration === "string"
            ? JSON.parse(existingGateway.configuration)
            : existingGateway.configuration || {};
        existingAccountId = cfg?.stripe_account_id || null;
      } catch {}
    }

    // Create account if missing
    let accountId = existingAccountId;
    if (!accountId) {
      const account = await stripe.accounts.create({
        type: "express",
        country: "US",
        email: user.email,
        business_type: "individual",
      });
      accountId = account.id;

      if (existingGateway) {
        const newCfg = JSON.stringify({
          ...JSON.parse(existingGateway.configuration || "{}"),
          stripe_account_id: accountId,
        });
        await query(
          "UPDATE payment_gateways SET configuration = ?, is_configured = ? WHERE id = ?",
          [newCfg, false, existingGateway.id]
        );
      } else {
        const configuration = JSON.stringify({ stripe_account_id: accountId });
        await query(
          "INSERT INTO payment_gateways (store_id, gateway_name, gateway_type, is_active, is_configured, configuration) VALUES (?, ?, 'stripe', TRUE, FALSE, ?)",
          [storeId, "Stripe", configuration]
        );
      }
    }

    // Create onboarding link
    const origin =
      request.headers.get("origin") ||
      (request.headers.get("x-forwarded-proto") && request.headers.get("host"))
        ? `${request.headers.get("x-forwarded-proto")}://${request.headers.get(
            "host"
          )}`
        : "";
    const { returnUrl, refreshUrl } = buildReturnUrls(origin, storeId);

    const accountLink = await stripe.accountLinks.create({
      account: accountId!,
      refresh_url: refreshUrl,
      return_url: returnUrl,
      type: "account_onboarding",
    });

    return NextResponse.json({
      onboarding_url: accountLink.url,
      stripe_account_id: accountId,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
