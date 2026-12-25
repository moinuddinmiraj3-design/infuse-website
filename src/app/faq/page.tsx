import type { Metadata } from "next";
import Link from "next/link";
import { faqPage } from "@/content/faqPage";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";
import FaqList from "@/components/ui/FaqList";

export const metadata: Metadata = {
  title: "FAQ | Infuse Fragrance",
  description: faqPage.intro,
};

// FAQ page: same header as the policy pages, then questions grouped by topic.
export default function Page() {
  return (
    <article className="px-4 pb-20 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-3xl text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{faqPage.label}</span>
      </nav>
      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">{faqPage.eyebrow}</Eyebrow>
        <Heading as="h1" text={faqPage.title} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{faqPage.intro}</p>
      </header>
      <FaqList groups={faqPage.groups} />
      <div className="mt-14 text-center">
        <p className="font-heading text-[22px] font-medium tracking-[-0.04em] sm:text-[26px]">Still have a question?</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "mt-6 gap-2")}>
          <Icon name="whatsapp" size={18} />
          Message us on WhatsApp
        </a>
      </div>
    </article>
  );
}
