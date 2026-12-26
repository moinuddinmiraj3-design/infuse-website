import type { Metadata } from "next";
import ShopView from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Best Sellers | Infuse Fragrance",
  description: "The Infuse perfume oils our customers reorder most.",
};

export default function Page() {
  return <ShopView preset="best" />;
}
