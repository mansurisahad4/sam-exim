import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/data/site";
import { Award, CheckCircle2, Globe2, Leaf, ShieldCheck, Sparkles, Truck, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us - SAM Exim | Indian Food Import & Export" },
      {
        name: "description",
        content:
          "Learn about SAM Exim — Co-founded by Samir Pathan. Exporters of premium Indian spices, dates, dry fruits and agricultural products worldwide.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#1c0f0d] py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 bg-[url('/images/about-hero-bg.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-wider uppercase text-white sm:text-5xl lg:text-6xl">
            ABOUT US
          </h1>
          <p className="mt-4 text-sm font-medium tracking-wide text-gray-300 sm:text-base">
            Your Trusted Partner in Global Food Import & Export
          </p>
        </div>
      </section>

      {/* Intro & 6-Image Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold uppercase leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                WELCOME TO SAM EXIM – YOUR TRUSTED PARTNER IN GLOBAL FOOD IMPORT & EXPORT
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
                <p>
                  At <strong>SAM Exim</strong>, we are passionate about bringing the <strong>authentic flavors of India</strong> to the global stage. As one of India’s <strong>leading exporter of Agriculture and Food Products</strong>, we take pride in our unwavering commitment to <strong>quality, sustainability, and customer satisfaction</strong>—values that have made us a trusted partner in the international market.
                </p>
                <p>
                  We specialize in the agriculture and Food product <strong>sourcing, processing, and export</strong> of premium-grade Products, carefully selected to meet the <strong>diverse culinary and industrial requirements</strong> of our clients across the world. Our products reflect the rich heritage of India, delivered with precision and care to ensure consistent taste, aroma, and freshness.
                </p>
                <div className="rounded-xl border border-red-100 bg-red-50/50 p-4 font-semibold text-red-900 text-xs sm:text-sm">
                  Our Services: Export, sourcing, customized packaging, international shipping, and trade documentation.
                </div>
              </div>
            </div>

            {/* 6 Image Grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Spices", url: "https://samexim.in/wp-content/uploads/2025/07/Whole-Spices.jpg" },
                { name: "Fresh Fruits", url: "https://samexim.in/wp-content/uploads/2025/07/fruits.jpg" },
                { name: "Vegetables", url: "https://samexim.in/wp-content/uploads/2025/07/vegetables.jpg" },
                { name: "Dry Fruits", url: "https://samexim.in/wp-content/uploads/2025/07/dry-fruit.jpg" },
                { name: "Grains & Pulses", url: "https://samexim.in/wp-content/uploads/2025/07/Pulses.jpg" },
                { name: "Natural Sweeteners", url: "https://samexim.in/wp-content/uploads/2025/11/sugar-1.jpg" },
              ].map((tile) => (
                <div key={tile.name} className="group overflow-hidden rounded-xl bg-gray-100 shadow-sm">
                  <img
                    src={tile.url}
                    alt={tile.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-square size-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Profile: Samir Pathan */}
      <section className="bg-gray-50 py-16 sm:py-24 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">
                <img
                  src="/images/founder.png"
                  alt="Samir Pathan - Co-Founder & Managing Director"
                  className="size-full object-cover"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-extrabold uppercase text-gray-900">SAMIR PATHAN</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-red-600">
                  CO-FOUNDER & MANAGING DIRECTOR
                </p>
                <p className="text-xs font-semibold text-gray-500">SAM EXIM, INDIA</p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              <p>
                <strong>Samir Pathan</strong> is the CO-Founder of <strong>Sam Exim</strong> and a highly respected <strong>Entrepreneur, Investor, and Merchant Exporter</strong> with decades of experience in the <strong>Agriculture and Food Products</strong> export industry. A passionate world traveler and business leader, he has built a strong reputation for connecting India’s rich agricultural and marine heritage with international markets, while upholding the values of quality, authenticity, and sustainability.
              </p>
              <p>
                Under his leadership, Sam Exim partners directly with farmers, producers, and manufacturers to source and supply premium products such as <strong>Whole Spices, Dry Fruits, Dates, Seeds, Herbs, Grains & Pulses, Fresh Fruits & Vegetables, Animal & Bird Feeds and Food Products</strong>. His vision ensures traceability, fair-trade practices, and long-term value creation for both producers and global buyers.
              </p>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <p className="font-semibold text-gray-900">
                  Member of BRICS-CCI:
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">
                  Samir Pathan is also a <strong>Lifetime Member of the BRICS Chamber of Commerce & Industry (BRICS-CCI)</strong>, reflecting his commitment to fostering economic cooperation, trade facilitation, and strategic partnerships across the BRICS nations — <strong>Brazil, Russia, India, China, and South Africa</strong>.
                </p>
              </div>
              <p>
                Driven by his passion for excellence, Samir Pathan continues to lead with a vision of delivering quality that speaks for itself — bridging India’s agricultural and marine strengths with the needs of global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SAM Exim */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              WHY CHOOSE SAM EXIM?
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Experience And Expertise",
                text: "With over 4 years of experience in the Agriculture and Food products export industry, SAM Exim has built a solid reputation for reliability, quality, and customer satisfaction.",
                icon: Award,
              },
              {
                title: "Commitment To Quality",
                text: "Quality is the cornerstone of our operations. From sourcing to packaging, we maintain strict quality control standards including ISO and HACCP certifications.",
                icon: ShieldCheck,
              },
              {
                title: "Sustainable Practices",
                text: "We believe in responsible sourcing and sustainable farming practices. By partnering with ethical farmers, we ensure minimal environmental impact.",
                icon: Leaf,
              },
              {
                title: "Customer-Centric Approach",
                text: "Customer satisfaction is our priority. We offer tailored solutions to meet specific requirements with efficiency and professionalism.",
                icon: Users,
              },
              {
                title: "Global Reach",
                text: "Our robust supply chain allows us to deliver products to clients across the globe: Americas, Europe, Middle East, Asia, and Africa.",
                icon: Globe2,
              },
              {
                title: "Innovative Packaging",
                text: "Advanced packaging technologies designed to preserve freshness, aroma, and natural qualities with extended shelf life.",
                icon: Sparkles,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-gray-50/50 p-8 shadow-sm transition-all hover:border-red-100 hover:bg-white hover:shadow-md"
              >
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <item.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-bold text-gray-900 text-lg sm:text-xl">{item.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process: From Farm To Fork */}
      <section className="bg-[#1c0f0d] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold uppercase text-white sm:text-3xl lg:text-4xl">
              OUR PROCESS: FROM FARM TO FORK
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-gray-300 sm:text-sm">
              We specialize in food-related products, offering high-quality Indian food items directly procured from accredited manufacturers for export to global markets.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { step: "01", title: "Ethical Sourcing", desc: "We work closely with farmers who follow sustainable and ethical farming practices." },
              { step: "02", title: "Rigorous Quality Control", desc: "Every batch undergoes stringent quality checks to ensure purity and freshness." },
              { step: "03", title: "State-Of-The-Art Processing", desc: "Using advanced technology, we retain natural oils, flavors, and nutrients." },
              { step: "04", title: "Efficient Packaging", desc: "Innovative packaging solutions preserve aroma and quality in transit." },
              { step: "05", title: "Global Logistics", desc: "Reliable supply chain ensures timely delivery to your location worldwide." },
            ].map((p) => (
              <div key={p.step} className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/10">
                <span className="text-2xl font-black text-[#ff0f39]">{p.step}</span>
                <h3 className="mt-3 text-base font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              INDUSTRIES WE SERVE
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Retailers & Wholesalers", desc: "Providing bulk quantities of all products with flexible packaging options." },
              { title: "Food & Beverage Industry", desc: "Supplying products to Hotel, Restaurant, and Catering (HORECA)." },
              { title: "Pharmaceuticals", desc: "Supplying materials with medicinal properties for health products." },
              { title: "Cosmetic Industry", desc: "Delivering natural ingredients for skin and hair care products." },
            ].map((ind) => (
              <div key={ind.title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
                <CheckCircle2 className="size-6 text-[#ff0f39]" />
                <h3 className="mt-4 text-base font-bold text-gray-900">{ind.title}</h3>
                <p className="mt-2 text-xs text-gray-600 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}


