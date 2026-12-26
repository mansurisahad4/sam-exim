import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { blogs } from "@/data/site";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/blogs/")({
  head: () =>
    buildSeoHead({
      title: "Blogs - SAM Exim | Indian Spices & Food Industry Insights",
      description:
        "Read SAM Exim blogs on Indian spices, masala blends, dry fruit mixtures, culinary tips, and international agricultural export trends.",
      path: "/blogs",
    }),
  component: BlogsPage,
});

function BlogsPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* Hero Banner */}
      <section className="relative bg-[#1c0f0d] py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 bg-[url('https://samexim.in/wp-content/uploads/2025/07/bg-spice.jpg')] bg-cover bg-center opacity-30 mix-blend-overlay" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-wider uppercase text-white sm:text-5xl lg:text-6xl">
            BLOGS
          </h1>
          <p className="mt-4 text-sm font-medium tracking-wide text-gray-300 sm:text-base">
            Insights, Guides & News from SAM Exim Export Desk
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {blogs.map((b) => (
              <article
                key={b.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={b.image}
                    alt={b.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[0.7rem] font-bold uppercase tracking-wider text-red-600">
                    BLOGS
                  </span>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-gray-900 line-clamp-2">
                    {b.title}
                  </h2>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-600 line-clamp-3">
                    {b.desc}
                  </p>
                  <Link
                    to="/blogs/$slug"
                    params={{ slug: b.slug }}
                    className="mt-6 inline-flex items-center text-xs font-bold text-[#ff0f39] transition-colors hover:text-red-700"
                  >
                    Read Full Article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
