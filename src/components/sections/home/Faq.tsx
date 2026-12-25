import { faq } from "@/content/home";
import FaqBlock from "@/components/ui/FaqBlock";
import Picture from "@/components/ui/Picture";

// FAQ above the footer on the home page.
export default function Faq() {
  return (
    <FaqBlock
      title={faq.title}
      items={faq.items}
      image={
        // Wrapper keeps the photo in the right-hand column (a <picture> on its own spills into the grid).
        // Fixed height on desktop so opening an answer never resizes the photo.
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-sand lg:aspect-auto lg:h-[780px] lg:rounded-2xl">
          <Picture
            src="/images/faq"
            widths={[800, 1254]}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={faq.imageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      }
    />
  );
}
