import { favourites } from "@/content/home";
import { products } from "@/data/products";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/product/ProductCard";
import { slideClass } from "./ProductTabs";

// Rating line + heading, then a product row.
// TODO: replace the eyebrow with your real review rating once you have one.
export default function Favourites() {
  return (
    <section className="pb-16 lg:pb-28">
      <div className="flex flex-col items-center px-4 text-center">
        <Eyebrow
          icon={
            <span className="flex text-primary">
              {[0, 1, 2, 3, 4].map((s) => (
                <Icon key={s} name="star" size={14} />
              ))}
            </span>
          }
        >
          {favourites.eyebrow}
        </Eyebrow>
        <Heading text={favourites.title} className="mt-3 text-[2rem] sm:text-[40px] lg:text-[44px]" />
      </div>
      <Carousel className="mt-12" trackClassName="gap-3 px-4 scroll-px-4 lg:px-8 lg:scroll-px-8">
        {products.slice(0, 10).map((p) => (
          <div key={p.slug} className={slideClass}>
            <ProductCard product={p} />
          </div>
        ))}
      </Carousel>
    </section>
  );
}
