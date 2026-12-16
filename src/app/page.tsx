import Hero from "@/components/sections/home/Hero";
import ProductTabs from "@/components/sections/home/ProductTabs";
import Showcase from "@/components/sections/home/Showcase";
import CollectionPanels from "@/components/sections/home/CollectionPanels";
import BrandPromise from "@/components/sections/home/BrandPromise";
import Favourites from "@/components/sections/home/Favourites";
import ShopTheLook from "@/components/sections/home/ShopTheLook";
import CollectionBand from "@/components/sections/home/CollectionBand";
import Reels from "@/components/sections/home/Reels";
import Faq from "@/components/sections/home/Faq";

// Home page, following the Teddy theme's section order.
// To move a section, move its line. To hide one, delete or comment out its line.
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductTabs />
      <Showcase />
      <CollectionPanels />
      <BrandPromise />
      <Favourites />
      <ShopTheLook />
      <CollectionBand />
      <Reels />
      <Faq />
    </>
  );
}
