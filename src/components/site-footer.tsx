import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ChevronRight } from "lucide-react";
import { company } from "@/data/site";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-[#1c0f0d] text-white">
      {/* WhatsApp Floating Chat Button */}
      <a
        href={company.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-bold text-white shadow-2xl transition-transform duration-300 hover:scale-105"
      >
        <span>Chat</span>
        <svg className="size-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: About */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-white">About us</h3>
            <p className="text-sm leading-relaxed text-gray-300">
              At <strong className="text-white">SAM Exim</strong>, we bring the authentic flavors of India to kitchens worldwide with a steadfast focus on quality, freshness, and sustainability.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <SocialLinks
                linkClassName="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-red-600"
                iconClassName="size-4 fill-current"
              />
            </div>
          </div>

          {/* Col 2: Help */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-white">Help</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {[
                { label: "Browse Products", to: "/products" },
                { label: "Help & Enquiries", to: "/contact" },
                { label: "Company Info", to: "/about" },
                { label: "Quality Certificates", to: "/certificates" },
                { label: "Shipping Details", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="flex items-center gap-1.5 transition-colors hover:text-white">
                    <ChevronRight className="size-3 text-white" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Support */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-white">Support</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {[
                { label: "Contact Us", to: "/contact" },
                { label: "About Us", to: "/about" },
                { label: "Certificates", to: "/certificates" },
                { label: "Products", to: "/products" },
                { label: "Blogs", to: "/blogs" },
                { label: "Bulk Enquiry", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="flex items-center gap-1.5 transition-colors hover:text-white">
                    <ChevronRight className="size-3 text-white" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div>
            <h3 className="mb-4 font-display text-lg font-bold text-white">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-white" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-white" />
                <a href={`tel:${company.phones[0]}`} className="hover:text-white">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-white" />
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-center text-xs text-gray-400 gap-2">
          <span>© {new Date().getFullYear()} SAM Exim. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}

