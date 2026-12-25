import type { Metadata } from "next";
import { promise } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Our Promise | Infuse Fragrance",
  description: "We do not sell counterfeit perfumes or present fake products as originals.",
};

export default function Page() {
  return <PolicyPage policy={promise} />;
}
