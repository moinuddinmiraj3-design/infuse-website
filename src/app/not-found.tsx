import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Page not found | Infuse Fragrance",
};

// Shown for any address that doesn't exist.
export default function NotFound() {
  return (
    <article className="px-4 pb-16 pt-16 text-center lg:px-8 lg:pb-28 lg:pt-24">
      <Eyebrow className="justify-center">Error 404</Eyebrow>
      <Heading as="h1" text="This Scent Has [Faded]" className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
      <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-black/75 sm:text-base">
        The page you&apos;re looking for isn&apos;t here. It may have moved, or the link has a typo.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className={buttonClass("primary")}>Shop all perfumes</Link>
        <Link href="/" className={buttonClass("outline")}>Back to home</Link>
      </div>
    </article>
  );
}
