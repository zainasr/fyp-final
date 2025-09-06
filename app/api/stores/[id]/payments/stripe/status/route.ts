import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/database";
import { getCurrentUser } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";

export async function GET(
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
      "SELECT id, user_id FROM stores WHERE id = ?",
      [storeId]
    )) as any;
    if (!store || store.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const gateway = (await queryOne(
      "SELECT id, is_configured, configuration FROM payment_gateways WHERE store_id = ? AND gateway_type = 'stripe' LIMIT 1",
      [storeId]
    )) as any;

    if (!gateway) {
      return NextResponse.json({
        connected: false,
        stripe_account_id: null,
        details_submitted: false,
        charges_enabled: false,
      });
    }

    let config: any = {};
    try {
      config =
        typeof gateway.configuration === "string"
          ? JSON.parse(gateway.configuration)
          : gateway.configuration || {};
    } catch (e) {
      config = {};
    }

    const stripeAccountId = config?.stripe_account_id || null;
    const connected = Boolean(stripeAccountId);

    let details_submitted = false;
    let charges_enabled = false;

    if (stripeAccountId) {
      try {
        const stripe = getStripe();
        const acct = await stripe.accounts.retrieve(stripeAccountId);
        details_submitted = Boolean((acct as any).details_submitted);
        charges_enabled = Boolean((acct as any).charges_enabled);
      } catch (e) {
        // ignore fetch errors; will be treated as incomplete
      }
    }

    return NextResponse.json({
      connected,
      stripe_account_id: stripeAccountId,
      details_submitted,
      charges_enabled,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
