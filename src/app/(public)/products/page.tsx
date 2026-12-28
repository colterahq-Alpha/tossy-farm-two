import type { Metadata } from "next";

import { ProductsView } from "@/components/product-components/products-view";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Piggery, poultry, catfish, grasscutters, goats, African Giant Snails, crops, vegetables and organic manure from Tossy Farms.",
};

export default function ProductsPage() {
  return <ProductsView />;
}
