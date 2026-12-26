import type { Metadata } from "next";
import CheckoutView from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout | Infuse Fragrance",
  description: "Complete your Infuse Fragrance order. Cash on delivery anywhere in Bangladesh.",
  robots: { index: false },
};

export default function Page() {
  return <CheckoutView />;
}
