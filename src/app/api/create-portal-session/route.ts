import { NextResponse } from "next/server";
import { getUropay } from "@/lib/uropay";

export async function POST(req: Request) {
  try {
    const uropay = getUropay();
    const { customerId } = await req.json();

    if (!customerId) {
      return NextResponse.json(
        { error: "Missing order ID" },
        { status: 400 }
      );
    }

    const { orderStatus } = await uropay.getOrderStatus(customerId);

    const isActive = orderStatus === "COMPLETED";
    const isPending = [
      "CREATED",
      "UTR_SUBMITTED",
      "REVIEW_REQUIRED",
      "UPDATED",
    ].includes(orderStatus);

    return NextResponse.json({
      hasSubscription: isActive,
      status: isActive ? "active" : isPending ? "pending" : "inactive",
      orderStatus,
      message: isActive
        ? "Your Pro Plan subscription is active."
        : isPending
          ? "Payment is being processed."
          : "No active subscription found.",
    });
  } catch (error) {
    console.error("UroPay portal error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch subscription details";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
