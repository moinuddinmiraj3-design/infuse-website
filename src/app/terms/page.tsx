import type { Metadata } from "next";
import { terms } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Infuse Fragrance",
  description: terms.intro,
};

export default function Page() {
  return <PolicyPage policy={terms} />;
}
