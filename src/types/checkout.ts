export interface CheckoutLineInput {
  productId: string;
  quantity: number;
}

export interface PurchaseLine {
  productId: string;
  slug: string;
  name: string;
  quantity: number;
  unitAmount: number;
  downloadName: string;
}
