import Link from "next/link";
import type { Policy } from "@/content/policies";
import { policyClosing } from "@/content/policies";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// Shared layout for shipping, returns and legal pages: breadcrumb, centred title,
// then one readable column of numbered sections, and a short help block at the end.
export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <article className="px-4 pb-20 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-3xl text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{policy.label}</span>
      </nav>

      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">{policy.eyebrow}</Eyebrow>
        <Heading as="h1" text={policy.title} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{policy.intro}</p>
      </header>

      <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
        {policy.sections.map((s) => (
          <section key={s.heading} className="grid gap-3 py-8 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-6 lg:py-10">
            <p className="font-heading text-[15px] font-medium text-primary sm:pt-1.5">{s.n}</p>
            <div>
              <h2 className="font-heading text-[24px] font-medium leading-tight tracking-[-0.04em] sm:text-[28px]">{s.heading}</h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-black/80 sm:text-base">
                {s.blocks.map((b, i) =>
                  "list" in b ? (
                    <ul key={i} className="space-y-2">
                      {b.list.map((x) => (
                        <li key={x} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  ) : "sub" in b ? (
                    <p key={i}>
                      <strong className="font-semibold text-black">{b.sub}{b.p ? ": " : ""}</strong>
                      {b.p}
                    </p>
                  ) : (
                    <p key={i}>{b.p}</p>
                  ),
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <footer className="mx-auto mt-12 max-w-3xl text-center lg:mt-16">
        <p className="font-heading text-[22px] font-medium tracking-[-0.04em] sm:text-[26px]">{(policy.closing ?? policyClosing).thanks}</p>
        {policy.closing?.text && <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-black/75">{policy.closing.text}</p>}
        <p className="mt-2 text-[15px] italic text-primary">{(policy.closing ?? policyClosing).tagline}</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "gap-2")}>
            <Icon name="whatsapp" size={18} />
            {policyClosing.whatsapp}
          </a>
          <Link href={policy.related.href} className="text-[15px] font-medium text-primary underline underline-offset-2">
            Read {policy.related.label.toLowerCase()}
          </Link>
        </div>
      </footer>
    </article>
  );
}
