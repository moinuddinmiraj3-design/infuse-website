import type { Metadata } from "next";
import { loyalty } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Loyalty Card | Infuse Fragrance",
  description: "A complimentary 6 ml perfume gift with every fourth qualifying order.",
};

export default function Page() {
  return <PolicyPage policy={loyalty} />;
}
