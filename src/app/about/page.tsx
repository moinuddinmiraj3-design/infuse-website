import type { Metadata } from "next";
import Link from "next/link";
import { about } from "@/content/about";
import { whatsappLink } from "@/config/site";
import Button, { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";
import Picture from "@/components/ui/Picture";

export const metadata: Metadata = {
  title: "About Us | Infuse Fragrance",
  description: about.hero.text,
};

// About page in the Teddy style: wide hero photo, story with photo, who we're for,
// what guides us (what we won't do beside how we see others), the vision line,
// then a maroon call to action.
export default function AboutPage() {
  const { hero, story, people, principles, wont, peers, vision, cta } = about;
  return (
    <>
      <section className="px-4 pt-6 lg:px-8 lg:pt-10">
        <div className="mx-auto max-w-4xl pb-10 pt-4 text-center lg:pb-14">
          <Eyebrow className="justify-center">{hero.eyebrow}</Eyebrow>
          <Heading as="h1" text={hero.title} className="mt-3 whitespace-pre-line text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{hero.text}</p>
        </div>
        <Picture
          src="/images/about-hero"
          widths={[1400, 2000, 2800]}
          mobile={{ src: "/images/about-hero-mobile", widths: [800, 1200] }}
          sizes="calc(100vw - 64px)"
          alt="Two Infuse perfume oil bottles on a wooden tray with a loyalty thank-you card"
          eager
          className="aspect-[4/5] w-full rounded-[20px] bg-sand object-cover lg:aspect-[2800/1200]"
        />
      </section>

      <section className="px-4 py-16 lg:px-8 lg:py-28">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:justify-center lg:gap-20 xl:grid-cols-[minmax(0,520px)_minmax(0,600px)] xl:gap-24">
          <Picture
            src="/images/about-story"
            widths={[800, 1122]}
            sizes="(min-width: 1024px) 45vw, 100vw"
            alt="Infuse Fragrance newspaper ad reading No fake perfumes, just the real fragrance experience"
            className="aspect-[4/5] w-full rounded-2xl bg-sand object-cover"
          />
          <div className="max-w-xl xl:max-w-none">
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <Heading text={story.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
            {story.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-[15px] leading-relaxed text-black/75 sm:text-base xl:text-[17px]">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{people.eyebrow}</Eyebrow>
          <Heading text={people.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{people.intro}</p>
        </div>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:mt-14 lg:gap-6 xl:grid-cols-4">
          {people.items.map((v, i) => (
            <li key={v.title} className="rounded-2xl border border-line p-7 lg:p-8">
              <span className="display text-lg text-primary">0{i + 1}</span>
              <h3 className="display mt-5 text-[22px] leading-tight">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-black/75">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>


      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{principles.eyebrow}</Eyebrow>
          <Heading text={principles.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col rounded-2xl border border-line p-7 lg:p-10">
            <Eyebrow>{wont.eyebrow}</Eyebrow>
            <Heading as="h3" text={wont.title} className="mt-3 text-[26px] sm:text-[30px]" />
            <ul className="mt-6 space-y-3">
              {wont.items.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-black/80 sm:text-base">
                  <Icon name="close" size={18} className="mt-0.5 shrink-0 text-primary" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <Link href="/our-promise" className="mt-6 self-start pt-0 lg:mt-auto lg:pt-6 inline-block text-[15px] font-medium text-primary underline underline-offset-2">
              Read our promise
            </Link>
          </div>
          <div className="flex flex-col rounded-2xl border border-line p-7 lg:p-10">
            <Eyebrow>{peers.eyebrow}</Eyebrow>
            <Heading as="h3" text={peers.title} className="mt-3 text-[26px] sm:text-[30px]" />
            <p className="mt-6 text-[15px] leading-relaxed text-black/80 sm:text-base">{peers.text}</p>
            <ul className="mt-3 space-y-3">
              {peers.items.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-black/80 sm:text-base">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-primary" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <Link href={peers.link.href} className="mt-6 self-start pt-0 lg:mt-auto lg:pt-6 inline-block text-[15px] font-medium text-primary underline underline-offset-2">
              {peers.link.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-4xl border-y border-line py-14 text-center lg:py-20">
          <Eyebrow className="justify-center">{vision.eyebrow}</Eyebrow>
          <Heading text={vision.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{vision.text}</p>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <div className="rounded-[20px] bg-primary px-6 py-16 text-center text-secondary lg:py-24">
          <Eyebrow light className="justify-center">{cta.eyebrow}</Eyebrow>
          <Heading text={cta.title} tone="cream" className="mt-3 text-[2.1rem] text-cream-light sm:text-[44px] lg:text-[48px]" />
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-secondary/80 sm:text-base">{cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={cta.shop.href} variant="cream">{cta.shop.label}</Button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline", "gap-2 border-secondary/70 text-secondary hover:bg-secondary hover:text-primary")}
            >
              <Icon name="whatsapp" size={18} />
              {cta.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
