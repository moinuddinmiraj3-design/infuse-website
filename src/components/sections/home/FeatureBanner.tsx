import { featureBanner } from "@/content/home";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// Text on the left, large image on the right.
export default function FeatureBanner() {
  return (
    <section className="py-16 lg:py-28">
      <div className="grid items-center gap-8 px-4 lg:grid-cols-[5fr_7fr] lg:gap-0 lg:px-8">
        <div className="order-2 lg:order-1 lg:pr-12">
          <p className="text-[13px] font-medium">{featureBanner.eyebrow}</p>
          <Heading text={featureBanner.title} className="mt-4 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-black/80">{featureBanner.text}</p>
          <Button href={featureBanner.cta.href} className="mt-8">
            {featureBanner.cta.label}
          </Button>
        </div>
        <ImagePlaceholder label={featureBanner.imageNote} className="order-1 aspect-[4/3] w-full rounded-xl lg:rounded-2xl lg:order-2 lg:aspect-[16/10]" />
      </div>
    </section>
  );
}
