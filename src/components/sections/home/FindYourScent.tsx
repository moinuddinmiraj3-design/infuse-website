import Link from "next/link";
import { findYourScent } from "@/content/home";
import { products } from "@/data/products";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";

// A small colour cue per mood, all within the brand palette.
const moodStyle: Record<string, string> = {
  fresh: "bg-secondary",
  sweet: "bg-sand",
  woody: "bg-primary-soft text-secondary",
  bold: "bg-primary text-secondary",
};

export default function FindYourScent() {
  return (
    <section id="find-your-scent" className="scroll-mt-24 py-16 lg:py-24">
      <Container>
        <SectionHeading eyebrow={findYourScent.eyebrow} title={findYourScent.title} subtitle={findYourScent.subtitle} />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {findYourScent.moods.map((m) => {
            const count = products.filter((p) => p.mood === m.id).length;
            const dark = m.id === "woody" || m.id === "bold";
            return (
              <Link
                key={m.id}
                href={`/shop?mood=${m.id}`}
                className={`group flex min-h-48 flex-col justify-between rounded-2xl p-5 transition-transform hover:-translate-y-1 sm:min-h-60 sm:p-7 ${moodStyle[m.id]} ${dark ? "" : "text-primary"}`}
              >
                <div>
                  <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-3xl">{m.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-secondary/80" : "text-muted"}`}>{m.text}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  {count} {count === 1 ? "scent" : "scents"}
                  <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Quiz prompt */}
        <div className="mt-5 flex flex-col items-start gap-5 rounded-2xl border border-line bg-cream-light p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-2xl font-medium text-primary">{findYourScent.quiz.title}</h3>
            <p className="mt-1 text-muted">{findYourScent.quiz.text}</p>
          </div>
          <Button href={findYourScent.quiz.href} size="lg" className="w-full sm:w-auto">
            {findYourScent.quiz.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
