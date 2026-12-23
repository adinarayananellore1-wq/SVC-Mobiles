// src/pages/Topbar.jsx
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MapPin, ShieldCheck, Headphones, Phone, Menu, X, Smartphone,
} from "lucide-react";

const PHONE = "+91 8686858788";
const TEL = "tel:+918686858788";
const ADDRESS = "Narukuru, Nellore district, Andhra Pradesh-524002";

/* Each item is one page. Add or rename pages here. */
const NAV = [
  { label: "Home", to: "/" },
  { label: "Mobiles", to: "/mobiles" },
  { label: "Accessories", to: "/accessories" },
  { label: "Our Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

/* Logo built in code: phone icon + "SVC Mobiles" + tagline. No image file needed. */
export function Logo({ className = "" }) {
  return (
    <Link to="/" aria-label="SVC Mobiles home" className={`flex items-center gap-3 ${className}`}>
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-300 to-yellow-500 text-[#061a4d] shadow-md shadow-black/30">
        <Smartphone size={26} strokeWidth={2.2} />
      </span>
      <span className="leading-none">
        <span className="block text-[22px] font-extrabold tracking-tight text-white">
          SVC <span className="text-yellow-400">Mobiles</span>
        </span>
        <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-sky-200">
          Buy &bull; Sell &bull; Service
        </span>
      </span>
    </Link>
  );
}

export default function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile menu with Esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Top info strip: darkest navy */}
      <div className="bg-[#030c2b] text-[11px] text-sky-100">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-center gap-x-10 gap-y-1 px-4 py-1.5 sm:px-6 md:justify-between lg:px-12 xl:px-16 2xl:px-24">
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-yellow-400" />
            {ADDRESS}
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-yellow-400" />
            100% Genuine Products
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <Headphones size={14} className="text-yellow-400" />
            Expert Support
          </span>
          <span className="flex items-center gap-2">
            <Phone size={14} className="text-yellow-400" />
            {PHONE}
          </span>
        </div>
      </div>

      {/* Navbar: royal blue gradient */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-gradient-to-r from-[#061a4d] via-[#0b2f8f] to-[#061a4d] shadow-lg shadow-black/30">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-12 xl:px-16 2xl:px-24">
          <Logo />

          {/* Desktop menu */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.label}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                    isActive
                      ? "bg-white text-[#061a4d]"
                      : "text-white hover:bg-white/10 hover:text-yellow-300"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}

            <a
              href={TEL}
              className="ml-3 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-1.5 text-[13px] font-bold text-[#061a4d] transition hover:bg-yellow-300"
            >
              <Phone size={14} /> Call now
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#061547] px-4 pb-4 pt-2 lg:hidden">
            {NAV.map((n) => (
              <NavLink
                key={n.label}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block border-b border-white/5 py-3 text-sm font-semibold last:border-0 ${
                    isActive ? "text-yellow-300" : "text-white"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <a
              href={TEL}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-yellow-400 py-2.5 text-sm font-bold text-[#061a4d]"
            >
              <Phone size={16} /> Call {PHONE}
            </a>
          </div>
        )}
      </header>
    </>
  );
}