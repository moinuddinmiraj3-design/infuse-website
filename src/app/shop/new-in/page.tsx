import type { Metadata } from "next";
import ShopView from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "New In | Infuse Fragrance",
  description: "The newest Infuse perfume oils.",
};

export default function Page() {
  return <ShopView preset="new" />;
}
