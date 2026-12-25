import type { Metadata } from "next";
import { returns } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Returns & Exchanges | Infuse Fragrance",
  description: returns.intro,
};

export default function Page() {
  return <PolicyPage policy={returns} />;
}
