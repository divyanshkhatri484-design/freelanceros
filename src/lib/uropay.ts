import crypto from "crypto";

export interface UroPayOrder {
  uroPayOrderId: string;
  orderStatus: string;
  upiString: string;
  qrCode: string;
  amountInRupees: string;
}

export interface UroPayClient {
  generateOrder(params: {
    amount: number;
    merchantOrderId: string;
    customerName: string;
    customerEmail: string;
    transactionNote?: string;
    vpa?: string;
    vpaName?: string;
    notes?: Record<string, string>;
  }): Promise<UroPayOrder>;

  getOrderStatus(uroPayOrderId: string): Promise<{ orderStatus: string }>;

  updateOrder(
    uroPayOrderId: string,
    referenceNumber: string
  ): Promise<{ orderStatus: string }>;
}

function createClient(): UroPayClient | null {
  const apiKey = process.env.UROPAY_API_KEY;
  const apiSecret = process.env.UROPAY_API_SECRET;

  if (!apiKey || !apiSecret) return null;

  const baseUrl = "https://api.uropay.me";
  const sha512Hash = crypto
    .createHash("sha512")
    .update(apiSecret)
    .digest("hex");

  const authHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-API-KEY": apiKey,
    Authorization: `Bearer ${sha512Hash}`,
  };

  const publicHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-API-KEY": apiKey,
  };

  async function handleResponse(res: Response) {
    const data = await res.json();
    if (data.status !== "success") {
      throw new Error(data.message || "UroPay API error");
    }
    return data.data;
  }

  return {
    async generateOrder(params) {
      const res = await fetch(`${baseUrl}/order/generate`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          amount: params.amount,
          merchantOrderId: params.merchantOrderId,
          customerName: params.customerName,
          customerEmail: params.customerEmail,
          transactionNote: params.transactionNote,
          vpa: params.vpa,
          vpaName: params.vpaName,
          notes: params.notes,
        }),
      });
      return handleResponse(res);
    },

    async getOrderStatus(uroPayOrderId) {
      // Status endpoint does NOT need the Authorization header (per UroPay docs)
      const res = await fetch(
        `${baseUrl}/order/status/${encodeURIComponent(uroPayOrderId)}`,
        { headers: publicHeaders }
      );
      return handleResponse(res);
    },

    async updateOrder(uroPayOrderId, referenceNumber) {
      const res = await fetch(`${baseUrl}/order/update`, {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({
          uroPayOrderId,
          referenceNumber,
        }),
      });
      return handleResponse(res);
    },
  };
}

export const uropay = createClient();

export function getUropay(): UroPayClient {
  if (!uropay) {
    throw new Error(
      "UroPay is not configured. Set UROPAY_API_KEY and UROPAY_API_SECRET in .env.local"
    );
  }
  return uropay;
}
