import { reviews } from "@/content/home";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";

export default function Reviews() {
  return (
    <section className="bg-secondary py-16 lg:py-24">
      <Container>
        <SectionHeading eyebrow={reviews.eyebrow} title={reviews.title} subtitle={reviews.subtitle} />

        {/* Masonry-style wall: text reviews mixed with chat screenshots */}
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {reviews.items.map((r) =>
            r.hasScreenshot ? (
              <figure key={r.id} className="break-inside-avoid overflow-hidden rounded-2xl bg-cream-light">
                <ImagePlaceholder label="Customer chat screenshot (Messenger / WhatsApp)" className="aspect-[3/4] w-full" />
                <figcaption className="px-5 py-4 text-sm">
                  <span className="font-semibold text-primary">{r.name}</span>
                  <span className="text-muted"> · {r.scent}</span>
                </figcaption>
              </figure>
            ) : (
              <figure key={r.id} className="break-inside-avoid rounded-2xl bg-cream-light p-6">
                <Icon name="quote" size={28} className="text-primary/25" />
                <div className="mt-3 flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Icon key={s} name="star" size={16} />
                  ))}
                </div>
                <blockquote className="mt-3 text-lg leading-snug text-black">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-primary">{r.name}</span>
                  <span className="text-muted"> · {r.scent}</span>
                </figcaption>
              </figure>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
