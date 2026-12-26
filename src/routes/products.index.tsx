import { createFileRoute, redirect } from "@tanstack/react-router";
import { ProductsCatalogue } from "@/components/products-catalogue";
import { categories } from "@/data/site";
import { buildSeoHead } from "@/lib/seo";

type ProductSearch = { category?: string | undefined };

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    category: typeof search["category"] === "string" ? search["category"] : undefined,
  }),
  beforeLoad: ({ search }) => {
    if (search.category && categories.some((c) => c.slug === search.category)) {
      throw redirect({
        to: "/products/category/$category",
        params: { category: search.category },
        statusCode: 301,
      });
    }
  },
  head: () =>
    buildSeoHead({
      title: "Products - SAM Exim | Indian Food Import & Export",
      description:
        "Browse SAM Exim product catalogue: Spices, Dates, Dry Fruits, Seeds, Herbs and Dehydrated Foods.",
      path: "/products",
    }),
  component: ProductsPage,
});

function ProductsPage() {
  return <ProductsCatalogue />;
}
