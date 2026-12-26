import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { certifications } from "@/data/site";
import { X, ZoomIn } from "lucide-react";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/certificates")({
  head: () =>
    buildSeoHead({
      title: "Certificates - SAM Exim | FSSAI, APEDA, ISO, Spice Board",
      description:
        "Official export & quality certificates of SAM Exim: APEDA RCMC, Baghban Trademark, CBC RCMC, FSSAI License, IEC, Spice Board, GST, Udyam Registration.",
      path: "/certificates",
    }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const [selectedCert, setSelectedCert] = useState<{ name: string; image: string } | null>(null);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* Hero Banner */}
      <section className="relative bg-[#1c0f0d] py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 bg-[url('https://samexim.in/wp-content/uploads/2025/07/bg-spice.jpg')] bg-cover bg-center opacity-30 mix-blend-overlay" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-wider uppercase text-white sm:text-5xl lg:text-6xl">
            CERTIFICATES
          </h1>
          <p className="mt-4 text-sm font-medium tracking-wide text-gray-300 sm:text-base">
            Verified Quality, International Food Safety & Government Registrations
          </p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <div
                key={c.name}
                onClick={() => setSelectedCert(c)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center rounded-xl bg-gray-50 p-4">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40 opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-gray-900 shadow-md">
                      <ZoomIn className="size-4 text-[#ff0f39]" /> View Certificate
                    </span>
                  </div>
                </div>
                <h3 className="mt-5 text-center font-bold text-gray-900 text-base">
                  {c.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-lg">{selectedCert.name}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 flex max-h-[75vh] items-center justify-center overflow-auto">
              <img
                src={selectedCert.image}
                alt={selectedCert.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
