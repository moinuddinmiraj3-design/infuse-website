import { hero } from "@/content/home";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function Hero() {
  return (
    <section className="pt-2 sm:pt-4">
      <Container>
        <div className="relative flex min-h-[640px] flex-col justify-end overflow-hidden rounded-3xl sm:aspect-[16/10] sm:min-h-0 lg:aspect-[16/8] lg:justify-center">
          <ImagePlaceholder
            label={hero.imageNote}
            tone="dark"
            labelPosition="top"
            className="absolute inset-0 h-full w-full"
          />
          {/* Gradient keeps text readable on any photo */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/30 to-transparent lg:bg-gradient-to-r lg:from-primary-dark/85 lg:via-primary-dark/40" />
          <div className="relative p-6 sm:p-10 lg:max-w-2xl lg:p-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary/75">{hero.eyebrow}</p>
            <h1 className="text-[2.6rem] leading-[0.98] font-medium tracking-[-0.04em] text-secondary sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-secondary/85 sm:text-lg">{hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={hero.primaryCta.href} variant="secondary" size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline-light" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
