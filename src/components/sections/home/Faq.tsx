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
        <Picture
          src="/images/faq"
          widths={[800, 1254]}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={faq.imageAlt}
          className="aspect-[4/3] w-full rounded-xl bg-sand object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[720px] lg:rounded-2xl"
        />
      }
    />
  );
}
