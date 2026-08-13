import type { CheckoutLineInput } from "@/types/checkout";

export async function startCheckout(items: CheckoutLineInput[]) {
  try {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });

    const data = (await response.json()) as { error?: string; url?: string };

    if (!response.ok || !data.url) {
      return { error: data.error ?? "Checkout failed." };
    }

    return { url: data.url };
  } catch {
    return { error: "Checkout failed. Please try again." };
  }
}
