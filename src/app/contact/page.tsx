import type { Metadata } from "next";
import Link from "next/link";
import { contactPage as c } from "@/content/contact";
import { site, whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Contact | Infuse Fragrance",
  description: c.intro,
};

const shownNumber = `+${site.whatsappNumber.replace(/^(\d{3})(\d{4})(\d+)$/, "$1 $2-$3")}`;
const socials = [
  { name: "facebook", label: "Facebook", href: site.social.facebook },
  { name: "instagram", label: "Instagram", href: site.social.instagram },
  { name: "tiktok", label: "TikTok", href: site.social.tiktok },
].filter((s) => (s.href as string) !== "#");

const card = "rounded-2xl border border-line p-6 sm:p-8";
const cardTitle = "font-heading text-[22px] font-medium leading-tight tracking-[-0.04em] sm:text-[24px]";
const body = "mt-2 text-[15px] leading-relaxed text-black/75";

// Contact page: same header as the policy pages, a large WhatsApp card (the fastest
// channel), then phone, email, reply hours and socials. No shop address: online only.
export default function Page() {
  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-5xl text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{c.label}</span>
      </nav>

      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">{c.eyebrow}</Eyebrow>
        <Heading as="h1" text={c.title} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{c.intro}</p>
      </header>

      <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-2 lg:gap-6">
        {/* WhatsApp: the main channel, so it gets the brand colour and the full left column */}
        <section className="flex flex-col justify-between rounded-2xl bg-primary p-6 text-secondary sm:p-8 lg:row-span-2 lg:p-10">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon name="whatsapp" size={22} />
            </span>
            <h2 className="mt-6 font-heading text-[28px] font-medium leading-tight tracking-[-0.04em] sm:text-[36px]">{c.whatsapp.title}</h2>
            <p className="mt-2 font-heading text-[20px] tracking-[-0.02em] sm:text-[22px]">{shownNumber}</p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-secondary/85 sm:text-base">{c.whatsapp.text}</p>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("cream", "mt-8 gap-2 self-start")}
          >
            <Icon name="whatsapp" size={18} />
            {c.whatsapp.cta}
          </a>
        </section>

        {c.phone.number && (
          <section className={card}>
            <h2 className={cardTitle}>{c.phone.title}</h2>
            <a href={`tel:${c.phone.number.replace(/[^\d+]/g, "")}`} className="mt-3 block font-heading text-[20px] text-primary hover:underline">
              {c.phone.number}
            </a>
            <p className={body}>{c.phone.text}</p>
          </section>
        )}

        {c.email.address && (
          <section className={card}>
            <h2 className={cardTitle}>{c.email.title}</h2>
            <a href={`mailto:${c.email.address}`} className="mt-3 block break-all font-heading text-[20px] text-primary hover:underline">
              {c.email.address}
            </a>
            <p className={body}>{c.email.text}</p>
          </section>
        )}

        <section className={card}>
          <h2 className={cardTitle}>{c.hours.title}</h2>
          <ul className="mt-3 space-y-1 text-[15px] text-black sm:text-base">
            {c.hours.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className={cardTitle}>{c.online.title}</h2>
          <p className="mt-3 font-heading text-[20px] text-primary">{c.online.status}</p>
          <p className={body}>{c.online.text}</p>
        </section>

        <section className={`${card} lg:col-span-2 lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div>
            <h2 className={cardTitle}>{c.social.title}</h2>
            <p className={body}>{c.social.text}</p>
          </div>
          <div className="mt-5 flex gap-3 lg:mt-0">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-primary hover:text-primary"
              >
                <Icon name={s.name} size={20} />
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="mx-auto mt-14 max-w-5xl text-center lg:mt-20">
        <p className="font-heading text-[22px] font-medium tracking-[-0.04em] sm:text-[26px]">{c.help.title}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {c.help.links.map((l) => (
            <Link key={l.href} href={l.href} className={buttonClass("outline")}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
