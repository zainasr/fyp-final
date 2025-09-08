import { NextRequest, NextResponse } from "next/server";
import { queryOne } from "@/lib/database";
import { getCurrentUser } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";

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
      "SELECT id, user_id FROM stores WHERE id = ?",
      [storeId]
    )) as any;
    if (!store || store.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const gateway = (await queryOne(
      "SELECT configuration FROM payment_gateways WHERE store_id = ? AND gateway_type = 'stripe' LIMIT 1",
      [storeId]
    )) as any;
    if (!gateway) {
      return NextResponse.json({ error: "Not connected" }, { status: 400 });
    }

    let accountId: string | null = null;
    try {
      const cfg =
        typeof gateway.configuration === "string"
          ? JSON.parse(gateway.configuration)
          : gateway.configuration || {};
      accountId = cfg?.stripe_account_id || null;
    } catch {}

    if (!accountId) {
      return NextResponse.json({ error: "Not connected" }, { status: 400 });
    }

    const stripe = getStripe();
    const link = await stripe.accounts.createLoginLink(accountId);
    return NextResponse.json({ url: link.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
