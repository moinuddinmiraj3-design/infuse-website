import type { Metadata } from "next";
import ResetPassword from "@/components/account/ResetPassword";

export const metadata: Metadata = {
  title: "Choose a new password | Infuse Fragrance",
  robots: { index: false },
};

export default function Page() {
  return <ResetPassword />;
}
