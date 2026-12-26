import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { blogs } from "@/data/site";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const blog = blogs.find((b) => b.slug === params.slug);
    if (!blog) throw notFound();
    return { blog };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return buildSeoHead({
        title: "Blog not found | SAM Exim",
        description: "The requested blog article could not be found.",
        path: "/blogs",
        noindex: true,
      });
    }
    const { blog } = loaderData;
    return buildSeoHead({
      title: `${blog.title} | SAM Exim Blog`,
      description: blog.desc,
      path: `/blogs/${blog.slug}`,
      image: blog.image,
      type: "article",
    });
  },
  component: BlogDetail,
});

function BlogDetail() {
  const { blog } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-red-600"
        >
          <ArrowLeft className="size-4" /> Back to Blogs
        </Link>

        <article className="mt-8">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            BLOGS
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
            {blog.title}
          </h1>

          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
            <img
              src={blog.image}
              alt={blog.title}
              className="max-h-[450px] w-full object-cover"
            />
          </div>

          <div className="prose prose-red mt-10 max-w-none text-base leading-relaxed text-gray-700 space-y-6">
            <p className="text-lg font-medium leading-relaxed text-gray-900">
              {blog.desc}
            </p>
            <p>
              At SAM Exim, we take tremendous pride in sourcing and exporting authentic Indian products across global markets. From carefully selecting raw spices and herbs from certified farms to deploying advanced processing, sortex cleaning, and climate-controlled packaging, our end-to-end supply chain ensures every shipment meets international standards.
            </p>
            <p>
              Whether you are a wholesaler, importer, distributor, or food manufacturing business, SAM Exim provides reliable bulk quantities, private labeling, and complete export documentation support (Phytosanitary, Certificate of Origin, COA, FSSAI & Spice Board compliance).
            </p>
          </div>

          <div className="mt-12 rounded-2xl bg-gray-50 p-8 text-center border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">Have a Bulk Requirement?</h3>
            <p className="mt-2 text-sm text-gray-600">
              Contact our export desk for specifications, samples, and customized quotes.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-block rounded-full bg-[#ff0f39] px-8 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-red-700"
            >
              Enquire Now
            </Link>
          </div>
        </article>
      </div>

      <SiteFooter />
    </div>
  );
}
