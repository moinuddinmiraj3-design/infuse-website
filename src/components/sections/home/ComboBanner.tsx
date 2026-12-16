import { comboBanner } from "@/content/home";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function ComboBanner() {
  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="grid overflow-hidden rounded-3xl bg-secondary lg:grid-cols-2">
          <ImagePlaceholder label={comboBanner.imageNote} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[480px]" />
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-soft">{comboBanner.eyebrow}</p>
            <h2 className="text-[2rem] leading-[1.05] font-medium tracking-[-0.03em] text-primary sm:text-5xl">
              {comboBanner.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{comboBanner.text}</p>
            <Button href={comboBanner.cta.href} size="lg" className="mt-8 self-start">
              {comboBanner.cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
