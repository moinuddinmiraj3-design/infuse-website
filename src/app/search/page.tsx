import type { Metadata } from "next";
import SearchView from "@/components/search/SearchView";

export const metadata: Metadata = {
  title: "Search | Infuse Fragrance",
  description: "Search Infuse perfume oils by name, note or occasion.",
};

export default function Page() {
  return <SearchView />;
}
