import type { Metadata } from "next";
import { about } from "@/content/about";
import { brandPromise } from "@/content/home";
import { whatsappLink } from "@/config/site";
import Button, { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export const metadata: Metadata = {
  title: "About Us | Infuse Fragrance",
  description: about.hero.text,
};

// About page in the Teddy style: wide hero photo, story with photo, values in three columns,
// the two ways to wear Infuse, the vision line, then a maroon call to action.
export default function AboutPage() {
  const { hero, story, values, vision, cta } = about;
  return (
    <>
      <section className="px-4 pt-6 lg:px-8 lg:pt-10">
        <div className="mx-auto max-w-4xl pb-10 pt-4 text-center lg:pb-14">
          <Eyebrow className="justify-center">{hero.eyebrow}</Eyebrow>
          <Heading as="h1" text={hero.title} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{hero.text}</p>
        </div>
        <ImagePlaceholder label={hero.image} className="aspect-[4/5] rounded-[20px] sm:aspect-[2560/1100]" />
      </section>

      <section className="px-4 py-16 lg:px-8 lg:py-28">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <ImagePlaceholder label={story.image} className="aspect-[4/5] rounded-2xl" />
          <div className="max-w-lg">
            <Eyebrow icon={<Icon name="bottle" size={16} className="text-primary" />}>{story.eyebrow}</Eyebrow>
            <Heading text={story.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
            {story.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-[15px] leading-relaxed text-black/75 sm:text-base">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-light px-4 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <Eyebrow className="justify-center">{values.eyebrow}</Eyebrow>
          <Heading text={values.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
        </div>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-3 lg:mt-14 lg:gap-6">
          {values.items.map((v) => (
            <li key={v.title} className="rounded-2xl border border-line bg-secondary p-7 lg:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-secondary">
                <Icon name={v.icon} size={20} />
              </span>
              <h3 className="display mt-6 text-[22px] leading-tight">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-black/75">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-16 lg:px-8 lg:py-28">
        <div className="text-center">
          <Heading text="Two Ways to [Wear Infuse]" className="text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {brandPromise.points.map((pt) => (
            <div key={pt.n} className="rounded-2xl border border-line p-7 lg:p-10">
              <span className="display text-lg text-primary">{pt.n}</span>
              <h3 className="display mt-4 text-[26px] leading-tight lg:text-[30px]">{pt.title}</h3>
              {"soon" in pt && pt.soon && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">Coming soon</p>
              )}
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-black/75">{pt.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-4xl border-y border-line py-14 text-center lg:py-20">
          <Eyebrow className="justify-center">{vision.eyebrow}</Eyebrow>
          <p className="display mt-5 text-[1.75rem] leading-[1.15] sm:text-[36px] lg:text-[40px]">{vision.text}</p>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 lg:pb-24">
        <div className="rounded-[20px] bg-primary px-6 py-16 text-center text-secondary lg:py-24">
          <Heading text={cta.title} tone="cream" className="text-[2.1rem] text-cream-light sm:text-[44px] lg:text-[52px]" />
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
