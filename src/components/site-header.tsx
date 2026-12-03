import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Mail, ChevronDown, Lock } from "lucide-react";
import { company, categories } from "@/data/site";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products", hasDropdown: true },
  { to: "/about", label: "About Us" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Bulk Enquiry" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-red-300 hover:text-white transition-colors bg-white/10 px-2.5 py-0.5 rounded-full"
            >
              <Lock className="size-3" />
              <span>Admin Portal</span>
            </Link>

            <div className="hidden items-center gap-4 sm:flex">
              {/* Social Icons */}
              <a
                href="#"
                aria-label="Facebook"
                className="transition-opacity hover:opacity-80"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="transition-opacity hover:opacity-80"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="transition-opacity hover:opacity-80"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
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
                onMouseEnter={() => item.hasDropdown && setDropdownOpen(true)}
                onMouseLeave={() => item.hasDropdown && setDropdownOpen(false)}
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
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-gray-100 bg-white py-3 shadow-xl backdrop-blur-md">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        to="/products"
                        search={{ category: c.slug }}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Right Button */}
          <div className="hidden lg:block">
            <Link
              to="/academy"
              className="inline-flex items-center rounded-full bg-[#0d4f7c] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#083858] hover:shadow-lg"
            >
              Import Export Academy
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
              to="/academy"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-block text-center rounded-full bg-[#0d4f7c] py-3 text-sm font-bold uppercase text-white shadow"
            >
              Import Export Academy
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-xs"
            >
              <Lock className="size-3.5" />
              Admin Portal Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


