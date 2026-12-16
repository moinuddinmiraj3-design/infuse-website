import Link from "next/link";
import { categories } from "@/content/home";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

export default function ShopByCategory() {
  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <SectionHeading title={categories.title} />
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
          {categories.items.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-auto"
            >
              <ImagePlaceholder
                label={c.imageNote}
                tone="dark"
                labelPosition="top"
                className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 className="text-3xl font-medium tracking-[-0.03em] text-secondary sm:text-4xl">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary/80">{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary">
                  {c.cta}
                  <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
