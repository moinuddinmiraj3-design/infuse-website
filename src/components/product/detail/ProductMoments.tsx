import { productPage } from "@/content/product";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// How to apply, in four photo steps after the details. The same on every product page. Scrolls sideways on phones.
export default function ProductMoments() {
  const h = productPage.howTo;
  return (
    <section className="pb-16 lg:pb-24">
      <div className="px-4 text-center">
        <Eyebrow className="justify-center">{h.eyebrow}</Eyebrow>
        <Heading text={h.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
      </div>
      <ol className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-8">
        {h.steps.map((s, i) => (
          <li key={s.title} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
            <ImagePlaceholder label={h.imageNote.replace("{n}", String(i + 1))} className="aspect-[4/5] w-full rounded-xl" />
            <div className="mt-5 px-2 text-center">
              <p className="text-[13px] font-semibold text-primary">Step {i + 1}</p>
              <h3 className="mt-1 font-heading text-[22px] font-medium tracking-[-0.04em] lg:text-[24px]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-black/70">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
