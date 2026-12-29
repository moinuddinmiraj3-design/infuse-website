import type { Metadata } from "next";
import TrioBuilder from "@/components/product/TrioBuilder";

export const metadata: Metadata = {
  title: "Build Your Trio | Infuse Fragrance",
  description: "Pick any 3 Infuse perfume oils in one size: 6 ml for ৳1,350, 12 ml for ৳2,350, or 15 ml for ৳2,770 with free delivery.",
};

export default function Page() {
  return (
    <section className="px-4 pb-24 pt-4 lg:px-8 lg:pb-28 lg:pt-6">
      <TrioBuilder />
    </section>
  );
}
