import Stripe from "stripe";

function createStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return null;
  }
  return new Stripe(key, {
    apiVersion: "2026-05-27.dahlia" as const,
    typescript: true,
  });
}

export const stripe = createStripeClient();

export function getStripe(): Stripe {
  if (!stripe) {
    throw new Error(
      "Stripe is not configured. Set STRIPE_SECRET_KEY in .env.local"
    );
  }
  return stripe;
}
