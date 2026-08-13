import { Webhooks } from "@polar-sh/nextjs";
import { NextResponse } from "next/server";

const webhookSecret = process.env.POLAR_WEBHOOK_SECRET;

export const POST = webhookSecret
  ? Webhooks({
      webhookSecret,
      onOrderPaid: async () => {
        // Downloads are authorized from the paid Polar checkout on the success page.
      },
    })
  : async () =>
      NextResponse.json({ error: "Polar webhook is not configured." }, { status: 503 });
