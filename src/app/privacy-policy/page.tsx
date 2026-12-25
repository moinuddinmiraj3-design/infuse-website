import type { Metadata } from "next";
import { privacy } from "@/content/policies";
import PolicyPage from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Infuse Fragrance",
  description: privacy.intro,
};

export default function Page() {
  return <PolicyPage policy={privacy} />;
}
