import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { company, categories } from "@/data/site";
import { SocialLinks } from "@/components/social-links";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products", hasDropdown: true },
  { to: "/about", label: "About Us" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Bulk Enquiry" },
  { to: "/blogs", label: "Blogs" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = () => {
    clearCloseTimer();
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
      closeTimerRef.current = null;
    }, 500);
  };

  const closeDropdownNow = () => {
    clearCloseTimer();
    setDropdownOpen(false);
  };

  useEffect(() => clearCloseTimer, []);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Top Contact Bar */}
      <div className="bg-[#281512] py-2 text-xs font-medium text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`tel:${company.phones[0]}`}
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Phone className="size-3.5 fill-white text-white" />
              <span>{company.phone}</span>
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Mail className="size-3.5 fill-white text-white" />
              <span>{company.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 sm:flex">
              <SocialLinks
                linkClassName="transition-opacity hover:opacity-80"
                iconClassName="size-3.5 fill-current"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Circular Logo */}
          <Link to="/" className="relative z-10 flex items-center">
            <div className="mt-2 grid size-20 place-items-center rounded-full bg-white p-2 shadow-md sm:mt-4 sm:size-24">
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && openDropdown()}
                onMouseLeave={() => item.hasDropdown && scheduleCloseDropdown()}
              >
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-[#0d4f7c] font-bold" }}
                  className="flex items-center gap-1 text-sm font-semibold text-gray-800 transition-colors hover:text-[#0d4f7c]"
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="size-4" />}
                </Link>

                {/* Categories Dropdown */}
                {item.hasDropdown && dropdownOpen && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="w-64 rounded-xl border border-gray-100 bg-white py-3 shadow-xl backdrop-blur-md">
                      {categories.map((c) => (
                        <Link
                          key={c.slug}
                          to="/products/category/$category"
                          params={{ category: c.slug }}
                          onClick={closeDropdownNow}
                          className="block px-4 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Right Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-[#0d4f7c] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#083858] hover:shadow-lg"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-gray-700 lg:hidden"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-6 shadow-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="text-base font-semibold text-gray-800 hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-block text-center rounded-full bg-[#0d4f7c] py-3 text-sm font-bold uppercase text-white shadow"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


