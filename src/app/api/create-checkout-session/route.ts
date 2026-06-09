import { NextResponse } from "next/server";
import { getUropay } from "@/lib/uropay";

export async function POST(req: Request) {
  try {
    const uropay = getUropay();
    const { priceId } = await req.json();

    if (!priceId) {
      return NextResponse.json(
        { error: "Missing plan ID" },
        { status: 400 }
      );
    }

    // Generate a unique merchant order ID for this payment
    const merchantOrderId = `pro-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    // ₹2500 (~$29/month) in paise as required by UroPay API
    const amount = 250000;

    const order = await uropay.generateOrder({
      amount,
      merchantOrderId,
      customerName: "FreelancerOS User",
      customerEmail: "user@example.com",
      transactionNote: `Pro Plan - FreelancerOS (${merchantOrderId})`,
      notes: {
        plan: "pro",
        source: "freelanceros",
        merchantOrderId,
      },
    });

    return NextResponse.json({
      orderId: order.uroPayOrderId,
      qrCode: order.qrCode,
      upiString: order.upiString,
      amount: order.amountInRupees,
      merchantOrderId,
    });
  } catch (error) {
    console.error("UroPay checkout error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Failed to create checkout session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
