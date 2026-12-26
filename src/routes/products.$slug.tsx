import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { categories, products } from "@/data/site";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return buildSeoHead({
        title: "Product not found | SAM Exim",
        description: "The requested product could not be found.",
        path: "/products",
        noindex: true,
      });
    }
    const { product } = loaderData;
    const title = `${product.name} — Export Quality | SAM Exim`;
    const description = `Buy export-grade ${product.name} from SAM Exim. Bulk and retail packing, custom grades, worldwide shipping from India.`;
    return buildSeoHead({
      title,
      description,
      path: `/products/${product.slug}`,
      image: product.image,
    });
  },
  component: ProductDetail,
});

const specs = [
  ["Packing", "10 / 25 kg bags, cartons, or custom private label"],
  ["Grade", "Machine cleaned, sortex, buyer specification"],
  ["MOQ", "1 x 20ft FCL (LCL on request)"],
  ["Shipment", "15–20 days from confirmed order"],
];

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const category = categories.find((c) => c.slug === product.category);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/products"
          search={{}}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-red-600"
        >
          <ArrowLeft className="size-4" /> Back to catalogue
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="aspect-square w-full object-contain"
            />
          </div>
          <div>
            {category && (
              <Link
                to="/products/category/$category"
                params={{ category: category.slug }}
                className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-600 transition-colors hover:bg-red-200"
              >
                {category.name}
              </Link>
            )}
            <h1 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Sourced directly from Indian growing belts and processed under certified hygiene standards. Available in multiple grades and packing formats to match your market requirement.
            </p>

            <dl className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              {specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-3 gap-3 p-4 text-sm">
                  <dt className="font-semibold text-gray-900">{label}</dt>
                  <dd className="col-span-2 text-gray-600">{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              to="/contact"
              className="mt-8 inline-block rounded-full bg-[#ff0f39] px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-red-700"
            >
              Request Quote &amp; Samples
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-gray-100 pt-12">
            <h2 className="text-2xl font-bold uppercase text-gray-900 sm:text-3xl">
              Related products
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group block rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-red-200 hover:shadow-lg"
                >
                  <div className="aspect-square overflow-hidden rounded-xl bg-gray-50">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="size-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 text-center font-bold text-gray-900 text-sm sm:text-base">
                    {p.name}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}

