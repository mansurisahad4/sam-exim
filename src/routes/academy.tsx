import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookOpen, Calendar, CheckCircle2, Clock, Globe, MapPin, Users, Video } from "lucide-react";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Import Export Academy - SAM Exim | Learn International Trade" },
      {
        name: "description",
        content:
          "Join Samexim's Import & Export Academy led by Mr. Samir Pathan. Learn global trade, export documentation, shipping & logistics.",
      },
    ],
  }),
  component: AcademyPage,
});

function AcademyPage() {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteHeader />

      {/* Hero Banner / Demo Class Announcement */}
      <section className="relative bg-[#0d4f7c] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            1 Hour Free Demo Class
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            The Ultimate Import–Export Guide For Beginners
          </h1>
          <p className="mt-4 max-w-3xl text-base text-gray-200 sm:text-lg">
            Start small, think global – your first step into international business.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-3xl">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <span className="text-xs text-gray-300">Date</span>
              <p className="font-bold text-white text-base">13 December</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <span className="text-xs text-gray-300">Time</span>
              <p className="font-bold text-white text-base">3 PM to 4 PM</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <span className="text-xs text-gray-300">Where</span>
              <p className="font-bold text-white text-base">ZOOM App</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <span className="text-xs text-gray-300">Language</span>
              <p className="font-bold text-white text-base">Hinglish</p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold uppercase text-gray-900 sm:text-3xl lg:text-4xl">
              What You Will Learn In This Course
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600">
              Samexim’s Import & Export Course is built by professionals with years of global trade experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Introduction To Global Trade", desc: "Fundamentals of import & export and understanding international business structure." },
              { title: "Export Documentation & Procedures", desc: "Learn step-by-step how to prepare invoices, packing lists, shipping bills, and certificates." },
              { title: "Shipping & Logistics Management", desc: "Discover how to manage freight forwarding, customs clearance, and global logistics." },
              { title: "Payment & Banking Methods", desc: "Understand Letters of Credit (LC), payment terms, forex management, and risk mitigation." },
              { title: "Product Selection & Market Research", desc: "Learn how to identify profitable export products and analyze target markets." },
              { title: "Government Schemes & Incentives", desc: "Get updated knowledge about DGFT policies, MEIS, and export promotion benefits." },
              { title: "Digital Marketing For Export", desc: "How to use B2B platforms, trade portals, and online strategies to find international buyers." },
              { title: "Practical Case Studies", desc: "Real-world examples and live Q&A with trade professionals." },
            ].map((module, i) => (
              <div key={module.title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
                <span className="text-xs font-bold text-red-600">MODULE 0{i + 1}</span>
                <h3 className="mt-2 text-base font-bold text-gray-900">{module.title}</h3>
                <p className="mt-2 text-xs text-gray-600 leading-relaxed">{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Profile */}
      <section className="bg-gray-50 py-16 sm:py-24 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-xs overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">
                <img
                  src="/images/founder.png"
                  alt="Mr. Samir Pathan - Exporter & International Trade Expert"
                  className="size-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-gray-900">Mr. Samir Pathan</h3>
              <p className="text-xs font-bold uppercase text-red-600">Exporter & International Trade Expert</p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">Meet Your Mentor</span>
              <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Practical, Industry-Focused Guidance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
                Mr. Samir Pathan is an experienced exporter and respected trainer in international trade. As the founder of the SAM Exim Import-Export Academy, he provides practical, industry-focused guidance to help entrepreneurs build successful global businesses. His expertise spans sourcing, documentation, logistics, and market development, enabling learners to navigate international trade with clarity and confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl sm:p-12">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold uppercase text-gray-900 sm:text-3xl">
                Get Started With Your Enrollment
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Limited seats available for upcoming batches. Secure your spot today!
              </p>
            </div>

            <form
              className="mt-8 grid gap-6 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setEnrolled(true);
              }}
            >
              <label className="grid gap-2 text-sm font-semibold text-gray-800">
                Full Name
                <input required type="text" className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none focus:border-red-500" />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-800">
                Profession / Student
                <input required type="text" className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none focus:border-red-500" />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-800">
                Phone Number
                <input required type="tel" className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none focus:border-red-500" />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-800">
                Email Address
                <input required type="email" className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none focus:border-red-500" />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-800 sm:col-span-2">
                Message / Query
                <textarea rows={3} className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal outline-none focus:border-red-500" />
              </label>

              <div className="sm:col-span-2 text-center">
                <button
                  type="submit"
                  className="rounded-full bg-[#ff0f39] px-10 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-red-700"
                >
                  Enroll Now
                </button>
                {enrolled && (
                  <p className="mt-4 text-sm font-semibold text-green-700">
                    Thank you! Your enrollment request has been submitted successfully.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
