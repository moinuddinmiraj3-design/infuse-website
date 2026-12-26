import type { Metadata } from "next";
import AuthView from "@/components/account/AuthView";

export const metadata: Metadata = {
  title: "Create account | Infuse Fragrance",
  description: "Create your Infuse Fragrance account.",
  robots: { index: false },
};

export default function Page() {
  return <AuthView mode="register" />;
}
