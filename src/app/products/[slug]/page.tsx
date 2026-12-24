import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { galleryOf, products, relatedTo } from "@/data/products";
import { productPage } from "@/content/product";
import ProductGallery from "@/components/product/detail/ProductGallery";
import ProductInfo from "@/components/product/detail/ProductInfo";
import ProductDetails from "@/components/product/detail/ProductDetails";
import ProductMoments from "@/components/product/detail/ProductMoments";
import ProductMarquee from "@/components/product/detail/ProductMarquee";
import ProductReviews from "@/components/product/detail/ProductReviews";
import ProductFaq from "@/components/product/detail/ProductFaq";
import ProductCard from "@/components/product/ProductCard";
import Heading from "@/components/ui/Heading";

// One template for every product: gallery on the left, buy box on the right (sticky on desktop),
// then the details section (description open, other rows stacked), then related products. All pages are built ahead of time from src/data/products.ts.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => products.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return { title: `${p.name} Perfume Oil | Infuse Fragrance`, description: p.profile ?? p.tagline };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = find((await params).slug);
  if (!product) notFound();

  return (
    <>
      <section className="px-4 pb-16 pt-4 lg:px-8 lg:pb-24 lg:pt-6">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[auto_minmax(0,600px)] lg:justify-center lg:gap-12 xl:gap-16">
          <ProductGallery images={galleryOf(product)} />
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      <section aria-label="Product details" className="px-4 pb-16 lg:px-8 lg:pb-24">
        <ProductDetails product={product} />
      </section>

      <ProductMoments product={product} />
      <ProductMarquee product={product} />
      <ProductReviews />

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <Heading text={productPage.relatedTitle} className="text-center text-[2rem] sm:text-[40px] lg:text-[44px]" />
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-12 lg:grid-cols-4">
          {relatedTo(product).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <ProductFaq product={product} />
    </>
  );
}
