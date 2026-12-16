import { whyInfuse } from "@/content/home";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";

export default function WhyInfuse() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading title={whyInfuse.title} align="center" />
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {whyInfuse.items.map((item) => (
            <div key={item.title} className="flex gap-4 rounded-2xl border border-line p-5 sm:flex-col sm:p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-secondary">
                <Icon name={item.icon} size={22} />
              </span>
              <div>
                <h3 className="text-xl font-medium text-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
