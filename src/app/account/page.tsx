import type { Metadata } from "next";
import AccountPage from "@/components/account/AccountPage";

export const metadata: Metadata = {
  title: "My account | Infuse Fragrance",
  description: "Sign in to see your orders and saved delivery details.",
  robots: { index: false },
};

export default function Page() {
  return <AccountPage />;
}
