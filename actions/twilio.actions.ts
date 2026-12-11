"use server";

import { auth } from "@/lib/auth";

export interface TwilioBalanceData {
  balance: string;
  currency: string;
}

export interface TwilioBalanceResponse {
  success: boolean;
  data?: TwilioBalanceData;
  error?: string;
}

export async function getTwilioBalanceAction(): Promise<TwilioBalanceResponse> {
  try {
    const session = (await auth()) as any;
    const token = session?.accessToken;

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/twilio/balance`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      }
    );

    const res = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMsg =
        res?.detail?.message ||
        res?.detail?.error ||
        res?.error ||
        res?.message ||
        "Failed to load Twilio balance";

      return {
        success: false,
        error: errorMsg,
      };
    }

    if (res?.data) {
      return {
        success: true,
        data: {
          balance: String(res.data.balance ?? "0"),
          currency: res.data.currency || "USD",
        },
      };
    }

    if (res?.balance !== undefined) {
      return {
        success: true,
        data: {
          balance: String(res.balance ?? "0"),
          currency: res.currency || "USD",
        },
      };
    }

    return {
      success: false,
      error:
        res?.detail?.message ||
        res?.detail?.error ||
        res?.error ||
        res?.message ||
        "Failed to load Twilio balance",
    };
  } catch (error: any) {
    console.error("Error fetching Twilio balance:", error);
    return {
      success: false,
      error: error?.message || "Failed to load Twilio balance",
    };
  }
}
