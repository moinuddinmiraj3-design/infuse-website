import type { Metadata } from "next";
import { delivery } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping & Delivery | Infuse Fragrance",
  description: delivery.intro,
};

export default function Page() {
  return <PolicyPage policy={delivery} />;
}
