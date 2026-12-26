import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductsCatalogue } from "@/components/products-catalogue";
import { categories } from "@/data/site";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/products/category/$category")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return buildSeoHead({
        title: "Category not found | SAM Exim",
        description: "The requested product category could not be found.",
        path: "/products",
        noindex: true,
      });
    }
    const { category } = loaderData;
    return buildSeoHead({
      title: `${category.name} Exporter from India — SAM Exim`,
      description: `${category.name}: ${category.blurb} Export-grade bulk & retail supply worldwide from SAM Exim, India.`,
      path: `/products/category/${category.slug}`,
      image: category.image,
    });
  },
  component: ProductCategoryPage,
});

function ProductCategoryPage() {
  const { category } = Route.useLoaderData();
  return <ProductsCatalogue active={category} />;
}
