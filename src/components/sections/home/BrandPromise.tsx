import { brandPromise } from "@/content/home";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// Editorial brand section: story and promise on the left, a tall photo that runs to the
// right edge of the screen. Nothing to buy here, only who Infuse is.
export default function BrandPromise() {
  return (
    <section className="py-16 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0">
        <div className="order-2 flex flex-col justify-center px-4 lg:order-1 lg:py-10 lg:pl-8 lg:pr-16">
          <Eyebrow icon={<Icon name="bottle" size={16} className="text-primary" />}>{brandPromise.eyebrow}</Eyebrow>
          <Heading text={brandPromise.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-black/80">{brandPromise.text}</p>

          <ol className="mt-12 max-w-md border-t border-line">
            {brandPromise.points.map((pt) => (
              <li key={pt.n} className="flex gap-5 border-b border-line py-6">
                <span className="display w-7 shrink-0 pt-0.5 text-lg text-primary">{pt.n}</span>
                <div>
                  <h3 className="display text-[22px] leading-tight">{pt.title}</h3>
                  {"soon" in pt && pt.soon && (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">Coming soon</p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-black/75">{pt.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-12 max-w-md text-sm font-semibold leading-relaxed">{brandPromise.promise}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={brandPromise.cta.href}>{brandPromise.cta.label}</Button>
          </div>
        </div>

        <img
          src="/images/brand-promise-800.webp"
          srcSet="/images/brand-promise-800.webp 800w, /images/brand-promise-1254.webp 1254w"
          sizes="(min-width: 1024px) 58vw, 100vw"
          alt={brandPromise.imageAlt}
          loading="lazy"
          decoding="async"
          className="order-1 mx-4 aspect-[4/5] w-[calc(100%-2rem)] bg-sand object-cover object-center rounded-xl lg:order-2 lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[760px] lg:w-full lg:rounded-none lg:rounded-l-2xl"
        />
      </div>
    </section>
  );
}
