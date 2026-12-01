import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  categories,
  certifications,
  company,
  products,
  promises,
  stats,
  whyUs,
  blogs,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home - SAM Exim | Indian Food Import & Export" },
      {
        name: "description",
        content:
          "Welcome to SAM Exim — Your Trusted Partner in Global Food Import & Export. Exporters of Whole Spices, Dates, Dry Fruits, Seeds, Herbs and Dehydrated Products.",
      },
      {
        property: "og:title",
        content: "Home - SAM Exim",
      },
      {
        property: "og:description",
        content:
          "At SAM Exim, we bring the authentic flavors of India to the global stage.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [activeTab, setActiveTab] = useState<"whole-spices" | "dates" | "dry-fruit">(
    "whole-spices"
  );
  const [slideOffset, setSlideOffset] = useState(0);

  // Filter products by tab
  const tabProducts = products.filter((p) => p.category === activeTab);
  const maxOffset = Math.max(0, tabProducts.length - 5);

  const handleNext = () => {
    setSlideOffset((prev) => (prev < maxOffset ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setSlideOffset((prev) => (prev > 0 ? prev - 1 : maxOffset));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[550px] w-full overflow-hidden bg-neutral-900 py-24 sm:py-32">
        {/* Background Image with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=85"
            alt="Spice Background"
            className="size-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-white sm:px-6">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gray-300 sm:text-sm">
            W E L C O M E &nbsp; T O &nbsp; S A M &nbsp; E X I M
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight uppercase sm:text-5xl lg:text-6xl lg:leading-tight">
            YOUR TRUSTED PARTNER IN GLOBAL FOOD IMPORT &amp; EXPORT
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            At SAM Exim, we bring the authentic flavors of India to the global stage. As
            one of India’s leading exporters of Agriculture and Food Products, we are
            committed to quality, sustainability, and customer satisfaction.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff0f39] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#e0082f]"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR TRENDING PRODUCTS SECTION */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        {/* Exact samexim.in decorative side graphics */}
        <div className="pointer-events-none absolute top-0 left-0 hidden h-full w-40 lg:block">
          <img
            src="/images/products-bg1.png"
            alt="Decorative Spices Border Left"
            referrerPolicy="no-referrer"
            className="h-full w-auto object-contain object-left"
          />
        </div>
        <div className="pointer-events-none absolute top-0 right-0 hidden w-72 lg:block">
          <img
            src="/images/products-bg2.png"
            alt="Decorative Spices Bowl Right"
            referrerPolicy="no-referrer"
            className="w-full object-contain object-right-top"
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              OUR TRENDING PRODUCTS
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-gray-600 sm:text-sm">
              Discover the finest selection of premium dates, nutrient-rich dry fruits,
              aromatic whole spices, and flavorful solar dehydrated products perfect for
              adding authentic taste and wholesome goodness to every dish.
            </p>
          </div>

          {/* Filter Pill Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { id: "whole-spices", label: "Whole Spices" },
              { id: "dates", label: "Dates" },
              { id: "dry-fruit", label: "Dry Fruits" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSlideOffset(0);
                }}
                className={`rounded-full px-7 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === tab.id
                    ? "bg-[#ff0f39] text-white shadow-md"
                    : "border border-gray-900 bg-white text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Carousel Grid */}
          <div className="mt-12 overflow-hidden px-2">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-6"
              style={{
                transform: `translateX(-${slideOffset * (100 / 5)}%)`,
              }}
            >
              {tabProducts.map((p) => (
                <div
                  key={p.slug}
                  className="w-full shrink-0 sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(20%-19.2px)]"
                >
                  <Link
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
                    <h3 className="mt-4 text-center font-bold text-gray-900 text-sm sm:text-base">
                      {p.name}
                    </h3>
                  </Link>
                </div>
              ))}
            </div>

            {/* Slider Navigation Arrows */}
            <div className="mt-8 flex justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Products"
                className="grid size-10 place-items-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-all hover:border-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Products"
                className="grid size-10 place-items-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-all hover:border-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="relative overflow-hidden bg-stone-900 py-20 text-white sm:py-28">
        {/* Slate / Herb Spice Texture Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=80"
            alt="About Spices Background"
            referrerPolicy="no-referrer"
            className="size-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-white sm:text-3xl lg:text-4xl">
              ABOUT US
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-gray-300 sm:text-base">
              {company.aboutText}
            </p>

            {/* 3 Stat Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white p-6 text-center text-gray-900 shadow-xl"
                >
                  <div className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-xs font-bold uppercase tracking-wider text-gray-700">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BROWSE BY CATEGORY SECTION */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              BROWSE BY CATEGORY
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/products"
                search={{ category: c.slug }}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4 bg-white">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                    {c.name}
                  </h3>
                  <div className="grid size-8 place-items-center rounded-full bg-red-50 text-red-600 transition-transform group-hover:translate-x-1 group-hover:bg-red-600 group-hover:text-white">
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              Why Choose Us
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item) => (
              <div
                key={item.n}
                className="rounded-2xl border border-gray-100 bg-gray-50/50 p-8 shadow-sm transition-all hover:border-red-100 hover:bg-white hover:shadow-md"
              >
                <span className="inline-block rounded-xl bg-red-100 px-3 py-1 text-sm font-extrabold text-red-600">
                  {item.n}
                </span>
                <h3 className="mt-4 font-bold text-gray-900 text-lg sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUR CORE PROMISES */}
      <section className="border-t border-b border-gray-100 bg-neutral-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <div key={p.title} className="flex flex-col items-center text-center">
                <img
                  src={p.iconUrl}
                  alt={p.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="size-20 object-contain"
                />
                <h3 className="mt-4 font-bold text-white text-lg sm:text-xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-300">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CERTIFICATIONS SECTION */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              Certifications
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-gray-600 sm:text-sm">
              Our operations meet rigorous international standards, backed by
              certifications such as ISO and HACCP, ensuring exceptional quality and food
              safety in every product.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="group flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:border-red-200 hover:shadow-md"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-20 max-w-full object-contain transition-transform group-hover:scale-105"
                />
                <span className="mt-3 text-center text-[0.7rem] font-bold uppercase text-gray-700">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BLOGS SECTION */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              Blogs
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {blogs.map((b) => (
              <div
                key={b.slug}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
              >
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <img
                    src={b.image}
                    alt={b.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold text-red-600 uppercase">
                    Blogs
                  </span>
                  <h3 className="mt-2 line-clamp-2 font-bold text-gray-900 text-base leading-snug group-hover:text-red-600">
                    {b.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-gray-600">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

