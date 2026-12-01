import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company, categories } from "@/data/site";
import { adminStore } from "@/lib/admin-store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us - SAM Exim | Bulk Enquiry & Export Desk" },
      {
        name: "description",
        content:
          "Contact SAM Exim for bulk enquiries, quotes and samples of Indian spices, dates, dry fruits and agricultural products.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* Hero Banner */}
      <section className="relative bg-[#1c0f0d] py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 bg-[url('https://samexim.in/wp-content/uploads/2025/07/bg-spice.jpg')] bg-cover bg-center opacity-30 mix-blend-overlay" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-wider uppercase text-white sm:text-5xl lg:text-6xl">
            CONTACT US
          </h1>
          <p className="mt-4 text-sm font-bold tracking-widest uppercase text-red-500 sm:text-base">
            EXPORTING INDIA’S ESSENCE TO THE WORLD
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
            At SAM Exim, we don’t just export Agriculture products and Food Products, we deliver a promise of quality, authenticity, and trust. Join us in sharing the vibrant flavors of India with the world. Contact us today to explore our offerings and start your journey with SAM Exim.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          {/* Info Card */}
          <aside className="h-fit rounded-3xl border border-gray-100 bg-gray-50 p-8 shadow-sm">
            <h2 className="text-xl font-bold uppercase text-gray-900">Export Office</h2>
            <ul className="mt-6 space-y-6 text-sm text-gray-600">
              <li className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Location</h4>
                  <p className="mt-1 leading-relaxed text-xs">{company.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <Phone className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="mt-1 text-xs">{company.phone}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="mt-1 text-xs">{company.email} | samexim4@gmail.com</p>
                </div>
              </li>
            </ul>
            <p className="mt-8 border-t border-gray-200 pt-6 text-xs leading-relaxed text-gray-500">
              Samples are dispatched on request. Full documentation support including phytosanitary, COA, certificate of origin and fumigation certificates provided.
            </p>
          </aside>

          {/* Contact Form */}
          <form
            className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl grid gap-6 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const name = (fd.get("name") as string) || "Trade Buyer";
              const phone = (fd.get("phone") as string) || "";
              const email = (fd.get("email") as string) || "";
              const productCategory = (fd.get("product") as string) || "General Enquiry";
              const message = (fd.get("message") as string) || "";

              adminStore.addInquiry({
                name,
                phone,
                email,
                productCategory,
                message,
              });

              setSent(true);
            }}
          >
            <Field label="Full Name" name="name" />
            <Field label="Phone Number" name="phone" />
            <Field label="Email Address" name="email" type="email" />

            <label className="grid gap-2 text-sm font-semibold text-gray-800">
              Required Product
              <select
                name="product"
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-red-500"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-800 sm:col-span-2">
              Enquiry Message
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Specify target product grade, estimated quantity, packaging type and destination port"
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-red-500"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button
                type="submit"
                className="rounded-full bg-[#ff0f39] px-10 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-red-700"
              >
                Send Enquiry
              </button>
              {sent && (
                <span className="text-sm font-semibold text-green-700">
                  Thank you! Your enquiry has been sent to SAM Exim export desk.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-gray-800">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-red-500"
      />
    </label>
  );
}


