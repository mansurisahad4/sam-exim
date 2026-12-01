import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { categories, products } from "@/data/site";

type ProductSearch = { category?: string | undefined };

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    category: typeof search["category"] === "string" ? search["category"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Products - SAM Exim | Indian Food Import & Export" },
      {
        name: "description",
        content:
          "Browse SAM Exim product catalogue: Spices, Dates, Dry Fruits, Seeds, Herbs and Dehydrated Foods.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;
  const active = categories.find((c) => c.slug === category);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold uppercase text-gray-900 sm:text-4xl">
          {active ? active.name : "OUR PRODUCTS"}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">
          {active
            ? active.blurb
            : "Export-grade Indian food products, available in bulk and retail packing with custom grades and private labelling."}
        </p>

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            to="/products"
            search={{}}
            className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
              !category
                ? "bg-[#ff0f39] text-white shadow-md"
                : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
            }`}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/products"
              search={{ category: c.slug }}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                category === c.slug
                  ? "bg-[#ff0f39] text-white shadow-md"
                  : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-gray-100 bg-gray-50 p-12 text-center">
            <h2 className="text-xl font-bold text-gray-800">Catalogue coming soon</h2>
            <p className="mt-2 text-sm text-gray-600">
              Items for this category are being listed. Send an enquiry and we will share the current specification sheet.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-block rounded-full bg-[#ff0f39] px-6 py-2.5 text-sm font-bold text-white shadow-md"
            >
              Enquire now
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((p) => (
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
                <h2 className="mt-4 text-center font-bold text-gray-900 text-sm sm:text-base">
                  {p.name}
                </h2>
                <span className="mt-1 block text-center text-xs font-medium text-gray-500">
                  {categories.find((c) => c.slug === p.category)?.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}

