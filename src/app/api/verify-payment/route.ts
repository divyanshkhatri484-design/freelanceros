import { NextResponse } from "next/server";
import { getUropay } from "@/lib/uropay";

export async function POST(req: Request) {
  try {
    const uropay = getUropay();
    const { orderId, referenceNumber } = await req.json();

    if (!orderId || !referenceNumber) {
      return NextResponse.json(
        { error: "Missing orderId or referenceNumber" },
        { status: 400 }
      );
    }

    const result = await uropay.updateOrder(orderId, referenceNumber);

    return NextResponse.json({
      verified: true,
      status: result.orderStatus,
      message: "Payment reference submitted. Verifying...",
    });
  } catch (error) {
    console.error("UroPay verification error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to verify payment";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
