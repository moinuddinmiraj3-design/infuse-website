import type { Metadata } from "next";
import ShopView from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop All Perfume Oils | Infuse Fragrance",
  description: "Browse Infuse Fragrance perfume oils and filter by mood.",
};

export default function Page() {
  return <ShopView preset="all" />;
}
