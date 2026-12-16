import Hero from "@/components/sections/home/Hero";
import ProductCollection from "@/components/sections/home/ProductCollection";
import ShopByCategory from "@/components/sections/home/ShopByCategory";
import ScentProfile from "@/components/sections/home/ScentProfile";
import FindYourScent from "@/components/sections/home/FindYourScent";
import ComboBanner from "@/components/sections/home/ComboBanner";
import Reviews from "@/components/sections/home/Reviews";
import WhyInfuse from "@/components/sections/home/WhyInfuse";
import Reels from "@/components/sections/home/Reels";

// Home page. Sections are listed in the order they appear.
// To move a section, move its line. To hide one, delete or comment out its line.
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCollection />
      <ShopByCategory />
      <ScentProfile />
      <FindYourScent />
      <ComboBanner />
      <Reviews />
      <WhyInfuse />
      <Reels />
    </>
  );
}
