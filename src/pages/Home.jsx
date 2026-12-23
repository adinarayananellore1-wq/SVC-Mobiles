// src/pages/Home.jsx
import {
  ShieldCheck, Headphones, ArrowRight, Star, Heart, MessageCircle,
  BadgeCheck, Check, Gem, Award, Wrench, Tags, ShoppingBag,
  Youtube, Facebook, Instagram, Twitter, MapPin, PhoneCall, Clock, Navigation,
} from "lucide-react";
import * as Si from "react-icons/si";
import TopBar, { Logo } from "./Topbar";
import heroBg from "../assets/bg1.png";
import imgMobile from "../assets/mobile.png";
import imgAccessories from "../assets/A1.png";
import imgWatch from "../assets/s1.png";
import imgAudio from "../assets/A2.png";
import imgCharger from "../assets/c1.png";
import imgPowerBank from "../assets/po.png";
import imgCases from "../assets/c2.png";
import imgScreen from "../assets/sp.png";
import imgIphone from "../assets/M1.png";
import imgGalaxy from "../assets/M2.png";
import imgOnePlus from "../assets/M3.png";
import imgVivo from "../assets/M4.png";
import waIcon from "../assets/W.png";
import bannerService from "../assets/bg2.png";
import bannerAccessories from "../assets/bg3.png";
import bannerExchange from "../assets/bg4.png";

/* ---------- Shop details: edit these once, used everywhere ---------- */
const SHOP = "SVC Mobiles";
const PHONE = "+91 8686858788";
const TEL = "tel:+918686858788";
const WA = "https://wa.me/918686858788";
const ADDRESS = "Narukuru, Nellore district, Andhra Pradesh - 524002";
const HOURS = "Mon – Sat, 9:30 AM – 9:00 PM"; // change to your real timings
const MAP_EMBED =
  "https://maps.google.com/maps?q=Narukuru%2C%20Nellore%2C%20Andhra%20Pradesh&z=13&output=embed";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Narukuru+Nellore+Andhra+Pradesh";

const waLink = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;
const inr = (n) => n.toLocaleString("en-IN");

/* Flat discount shown across the site. Change the number to change every price. */
const OFFER_PCT = 15;
const salePrice = (mrp) => Math.round((mrp * (100 - OFFER_PCT)) / 100);

/* Same side padding for every section */
const WRAP = "mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-24";

/* ---------- Data ---------- */

/* Brand logos with their brand colors. If a logo isn't available, the brand name
   is shown in the same color instead, so the page never breaks. */
const BRANDS = [
  { name: "Apple", icon: "SiApple", color: "#111111", size: 30 },
  { name: "Samsung", icon: "SiSamsung", color: "#1428A0", size: 70 },
  { name: "OnePlus", icon: "SiOneplus", color: "#F5010C", size: 30 },
  { name: "vivo", icon: "SiVivo", color: "#415FFF", size: 46 },
  { name: "realme", icon: "SiRealme", color: "#F5B400", size: 62 },
  { name: "OPPO", icon: "SiOppo", color: "#1D8A4A", size: 58 },
  { name: "motorola", icon: "SiMotorola", color: "#2F6FE0", size: 30 },
  { name: "Xiaomi", icon: "SiXiaomi", color: "#FF6900", size: 30 },
  { name: "Poco", icon: "SiPoco", color: "#111111", size: 56 },
  { name: "iQOO", icon: "SiIqoo", color: "#1E40AF", size: 50 },
  { name: "Nothing", icon: "SiNothing", color: "#111111", size: 60 },
  { name: "Google Pixel", icon: "SiGooglepixel", color: "#4285F4", size: 30 },
];

const CATEGORIES = [
  { name: "Mobiles", img: imgMobile, tint: "from-sky-100 to-blue-300" },
  { name: "Accessories", img: imgAccessories, tint: "from-orange-100 to-orange-300" },
  { name: "Smart Watches", img: imgWatch, tint: "from-cyan-100 to-sky-300" },
  { name: "Audio", img: imgAudio, tint: "from-rose-100 to-rose-300" },
  { name: "Chargers & Cables", img: imgCharger, tint: "from-emerald-100 to-emerald-300" },
  { name: "Power Banks", img: imgPowerBank, tint: "from-amber-100 to-amber-300" },
  { name: "Cases & Covers", img: imgCases, tint: "from-violet-100 to-violet-300" },
  { name: "Screen Protectors", img: imgScreen, tint: "from-indigo-100 to-indigo-300" },
];

/* Sample prices: replace with your real ones */
const PRODUCTS = [
  { tag: "Best Seller", tagColor: "bg-blue-600", name: "Apple iPhone 16", img: imgIphone, spec: "128GB | 8GB RAM", rating: "4.8", reviews: "12k+", mrp: 89900 },
  { tag: "New Launch", tagColor: "bg-red-600", name: "Samsung Galaxy S25", img: imgGalaxy, spec: "256GB | 12GB RAM", rating: "4.7", reviews: "8k+", mrp: 84999 },
  { tag: "Special Offer", tagColor: "bg-green-600", name: "OnePlus 13R", img: imgOnePlus, spec: "256GB | 12GB RAM", rating: "4.7", reviews: "6k+", mrp: 54999 },
  { tag: "Top Rated", tagColor: "bg-purple-600", name: "vivo V60", img: imgVivo, spec: "256GB | 12GB RAM", rating: "4.6", reviews: "5k+", mrp: 49999 },
];

const TRUST = [
  { icon: BadgeCheck, title: "Trusted local store", sub: "Serving Nellore district" },
  { icon: Gem, title: "Secure payments", sub: "Safe and simple checkout" },
  { icon: Award, title: "Official warranty", sub: "On every brand we sell" },
  { icon: Headphones, title: "Dedicated support", sub: "Real people, quick replies" },
];

const QUICK_LINKS = [
  { label: "Home", href: "#" },
  { label: "Mobiles", href: "#featured" },
  { label: "Accessories", href: "#shop" },
  { label: "Our Services", href: "#services" },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#contact" },
];

/* ---------- Small components ---------- */

/* Shows the logo if it exists; otherwise a bold brand-colored name */
function BrandLogo({ name, icon, color, size }) {
  const Icon = Si[icon];
  if (Icon) return <Icon size={size} color={color} />;
  return (
    <span style={{ color }} className="text-lg font-extrabold tracking-tight">
      {name}
    </span>
  );
}

function SectionTitle({ children, sub, link, href = "#" }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-blue-600 to-yellow-400 sm:h-7" />
          {children}
        </h2>
        {sub && <p className="mt-1 pl-[18px] text-xs text-slate-500 sm:text-sm">{sub}</p>}
      </div>
      {link && (
        <a href={href} className="flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline sm:text-sm">
          {link} <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}

/* ---------- Page ---------- */
export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900">
      <TopBar />

      <style>{`
        @keyframes brand-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .brand-track { animation: brand-scroll 45s linear infinite; }
        .brand-marquee:hover .brand-track { animation-play-state: paused; }
        @keyframes badge-float { 0%,100% { transform: rotate(10deg) translateY(0); } 50% { transform: rotate(10deg) translateY(-6px); } }
        .badge-float { transform: rotate(10deg); animation: badge-float 3.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .brand-track, .badge-float { animation: none; } }
      `}</style>

      {/* ================= Hero ================= */}
      <section className="relative overflow-hidden bg-black text-white lg:h-[calc(100vh-96px)] lg:max-h-[760px] lg:min-h-[560px]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 70% at 12% 40%, rgba(10,58,181,0.30), transparent 70%), radial-gradient(40% 60% at 78% 62%, rgba(37,99,235,0.25), transparent 70%)",
          }}
        />

        <div className={`relative z-10 py-6 lg:flex lg:h-full lg:items-center lg:py-0 ${WRAP}`}>
          <div className="max-w-xl lg:max-w-[560px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-3.5 py-1 text-xs font-medium text-sky-100 sm:text-sm">
                <MapPin size={15} className="text-yellow-400" />
                Now open in Narukuru, Nellore
              </span>
              <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-slate-900 sm:text-sm">
                Flat {OFFER_PCT}% OFF
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-bold leading-[1.1] lg:text-5xl">
              Upgrade to a
              <span className="block bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-5xl font-extrabold italic text-transparent lg:text-6xl">
                Smarter <span className="not-italic text-white">Life</span>
              </span>
            </h1>

            <p className="mt-3 text-sm font-semibold text-sky-50 sm:text-lg">
              Latest Smartphones &bull; Best Prices &bull; Exciting Offers
            </p>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-sky-100/90">
              From the newest flagships to budget-friendly picks, find the right phone
              and accessories at {SHOP}. Every product is genuine, comes with an
              official warranty, and our team helps you choose, set up and service it.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#featured"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow-400 px-3 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-yellow-400/20 transition hover:bg-yellow-300 sm:px-7 sm:text-base"
              >
                <ShoppingBag size={18} /> Shop Now <ArrowRight size={16} />
              </a>
              <a
                href={waLink(`Hi ${SHOP}, I need help choosing a phone.`)}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-6 sm:text-base"
              >
                <MessageCircle size={18} /> Chat with us
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs sm:gap-3 sm:text-left sm:text-sm">
              <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
                <ShieldCheck size={28} className="shrink-0 text-sky-300" />
                <span className="leading-snug">100% Genuine<br />Products</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
                <Tags size={28} className="shrink-0 text-yellow-400" />
                <span className="leading-snug">Best Prices<br />Great value deals</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
                <Wrench size={28} className="shrink-0 text-sky-300" />
                <span className="leading-snug">Expert Service<br />Reliable repairs</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-white/15 pt-4 text-xs font-medium text-sky-100 sm:text-sm">
              <span className="flex items-center gap-1.5"><Check size={15} className="text-yellow-400" /> Easy EMI options</span>
              <span className="flex items-center gap-1.5"><Check size={15} className="text-yellow-400" /> Exchange your old phone</span>
              <span className="flex items-center gap-1.5"><Check size={15} className="text-yellow-400" /> Free setup help</span>
            </div>
          </div>
        </div>

        {/* discount badge (desktop only) */}
        <div className="badge-float absolute right-4 top-4 z-20 hidden h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 text-[#061a4d] shadow-xl shadow-yellow-500/30 ring-4 ring-yellow-200/30 lg:flex xl:right-12 xl:top-8 xl:h-32 xl:w-32">
          <span className="text-[11px] font-bold tracking-[0.25em]">FLAT</span>
          <span className="text-4xl font-extrabold leading-none xl:text-5xl">{OFFER_PCT}%</span>
          <span className="text-sm font-extrabold tracking-wide">OFF</span>
        </div>

        <img
          src={heroBg}
          alt="Latest smartphones, AirPods, smartwatch and neckband"
          className="relative z-0 mx-auto w-full select-none lg:absolute lg:right-6 lg:top-1/2 lg:mx-0 lg:w-[57vw] lg:max-w-[1060px] lg:-translate-y-1/2 lg:[-webkit-mask-image:linear-gradient(to_right,transparent,black_12%)] lg:[mask-image:linear-gradient(to_right,transparent,black_12%)] xl:right-10 2xl:right-16"
        />
      </section>

      {/* ================= Brand strip ================= */}
      <section id="brands" className="scroll-mt-24">
        <div className="brand-marquee overflow-hidden border-y border-slate-200 bg-white py-3 sm:py-4">
          <div className="brand-track flex w-max">
            {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
              <a
                key={`${b.name}-${i}`}
                href="#featured"
                title={b.name}
                aria-label={b.name}
                aria-hidden={i >= BRANDS.length ? "true" : undefined}
                tabIndex={i >= BRANDS.length ? -1 : undefined}
                className="mr-2 flex h-14 w-28 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 transition hover:border-blue-200 hover:bg-white hover:shadow-md sm:mr-3 sm:h-20 sm:w-40"
              >
                <BrandLogo {...b} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Categories ================= */}
      <section id="shop" className={`scroll-mt-24 pt-6 sm:pt-8 ${WRAP}`}>
        <SectionTitle sub="Everything for your phone in one place" link="Explore more" href="#featured">
          Shop by category
        </SectionTitle>
        <div className="grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
          {CATEGORIES.map(({ name, img, tint }) => (
            <a
              key={name}
              href="#"
              className={`group overflow-hidden rounded-xl bg-gradient-to-b sm:rounded-2xl ${tint} shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="aspect-square overflow-hidden">
                <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover mix-blend-multiply transition duration-300 group-hover:scale-105" />
              </div>
              <p className="px-1 py-1.5 text-center text-[11px] font-bold leading-tight text-slate-900 sm:px-2 sm:py-2.5 sm:text-sm">{name}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ================= Flat offer band ================= */}
      <section className={`mt-6 ${WRAP}`}>
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#061a4d] via-[#0b2f8f] to-[#1d4ed8] p-5 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
          <span className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-yellow-400/20" />
          <span className="pointer-events-none absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/5" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest text-yellow-300 sm:text-sm">Limited time offer</p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight sm:text-4xl">
              Flat <span className="text-yellow-400">{OFFER_PCT}% OFF</span> on mobiles and accessories
            </h3>
            <p className="mt-2 max-w-xl text-sm text-sky-100 sm:text-base">
              Visit the store or message us on WhatsApp to claim your discount. Ask our team for the offer details.
            </p>
          </div>
          <div className="relative grid gap-2 sm:flex sm:flex-wrap sm:gap-3">
            <a
              href={waLink(`Hi ${SHOP}, I want to claim the flat ${OFFER_PCT}% offer.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 font-bold text-white transition hover:bg-green-500"
            >
              <img src={waIcon} alt="" className="h-5 w-5 rounded-full" /> Claim on WhatsApp
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-yellow-300">
              Visit store <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= Featured mobiles ================= */}
      <section id="featured" className={`scroll-mt-24 pt-6 sm:pt-8 ${WRAP}`}>
        <SectionTitle sub="Popular phones, ready to take home" link="View all">
          Featured mobiles
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {PRODUCTS.map((p) => {
            const price = salePrice(p.mrp);
            return (
              <article key={p.name} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
                <div className="relative flex h-40 items-center justify-center bg-gradient-to-b from-blue-50 to-slate-100 sm:h-56">
                  <span className={`absolute left-2 top-2 rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-white sm:left-3 sm:top-3 sm:px-2 sm:py-1 sm:text-xs ${p.tagColor}`}>
                    {p.tag}
                  </span>
                  <button
                    aria-label={`Save ${p.name}`}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 shadow transition hover:text-red-500 sm:right-3 sm:top-3"
                  >
                    <Heart size={17} />
                  </button>
                  <img src={p.img} alt={p.name} loading="lazy" className="h-28 w-full object-contain mix-blend-multiply sm:h-48" />
                </div>

                <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">{p.name}</h3>
                  <p className="text-xs text-blue-600 sm:text-sm">{p.spec}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-1 text-xs sm:text-sm">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <b>{p.rating}</b>
                    <span className="text-slate-500">({p.reviews} reviews)</span>
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-lg font-extrabold text-blue-700 sm:text-2xl">₹{inr(price)}</span>
                    <span className="text-xs text-slate-400 line-through sm:text-sm">₹{inr(p.mrp)}</span>
                    <span className="rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-700 sm:text-xs">Flat {OFFER_PCT}% off</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-green-700">You save ₹{inr(p.mrp - price)}</p>

                  <a
                    href={waLink(`Hi ${SHOP}, I'm interested in the ${p.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-green-600 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    <img src={waIcon} alt="" className="h-5 w-5 rounded-full" /> WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= Service center banner ================= */}
      <section id="services" className={`scroll-mt-24 mt-6 ${WRAP}`}>
        <a
          href={waLink(`Hi ${SHOP}, I'd like to book a repair.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Book a mobile repair on WhatsApp"
          className="block overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl sm:rounded-3xl"
        >
          <img src={bannerService} alt="Mobile repair experts: screen, battery, software and charging port repairs" loading="lazy" className="h-auto w-full" />
        </a>
      </section>

      {/* ================= Promo banners ================= */}
      <section className={`mt-6 grid gap-4 sm:gap-5 lg:grid-cols-2 ${WRAP}`}>
        <a href="#shop" aria-label="Shop accessories" className="block overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl sm:rounded-3xl">
          <img src={bannerAccessories} alt="Accessories at unbeatable prices" loading="lazy" className="h-auto w-full" />
        </a>
        <a
          href={waLink(`Hi ${SHOP}, I'd like to exchange my old phone.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Exchange your old phone on WhatsApp"
          className="block overflow-hidden rounded-2xl shadow-md transition hover:shadow-xl sm:rounded-3xl"
        >
          <img src={bannerExchange} alt="Exchange your old phone and get up to 15,000 rupees off" loading="lazy" className="h-auto w-full" />
        </a>
      </section>

      {/* ================= Trust strip ================= */}
      <section className={`mt-6 ${WRAP}`}>
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-gradient-to-r from-[#061a4d] to-[#0b2f8f] p-4 text-white shadow-sm sm:p-6 lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-yellow-300 sm:h-14 sm:w-14">
                <Icon size={26} strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-sm font-bold text-white sm:text-base">{title}</p>
                <p className="text-xs text-sky-200 sm:text-sm">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= Visit our store ================= */}
      <section id="contact" className={`scroll-mt-24 mt-6 ${WRAP}`}>
        <SectionTitle sub="Come see the latest phones in person">Visit our store</SectionTitle>
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-3 p-4 sm:space-y-6 sm:p-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-9 w-9 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={22} />
              </span>
              <div>
                <p className="font-bold">{SHOP}</p>
                <p className="text-sm text-slate-600">{ADDRESS}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-9 w-9 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <PhoneCall size={22} />
              </span>
              <div>
                <p className="font-bold">Call or WhatsApp</p>
                <a href={TEL} className="text-sm text-slate-600 hover:text-blue-700">{PHONE}</a>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-9 w-9 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock size={22} />
              </span>
              <div>
                <p className="font-bold">Opening hours</p>
                <p className="text-sm text-slate-600">{HOURS}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-3">
              <a href={MAP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b2a7a] whitespace-nowrap px-2 py-2.5 text-xs font-bold sm:px-5 sm:text-sm text-white transition hover:bg-blue-900">
                <Navigation size={16} /> Get directions
              </a>
              <a href={waLink(`Hi ${SHOP}, I'm planning to visit your store.`)} className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 whitespace-nowrap px-2 py-2.5 text-xs font-bold sm:px-5 sm:text-sm text-white transition hover:bg-green-700">
                <img src={waIcon} alt="" className="h-5 w-5 rounded-full" /> WhatsApp us
              </a>
            </div>
          </div>

          <iframe
            title={`${SHOP} location map`}
            src={MAP_EMBED}
            className="block h-60 w-full border-0 sm:h-72 lg:h-full lg:min-h-[340px]"
          />
        </div>
      </section>

      {/* ================= Footer ================= */}
      <footer className="mt-10 bg-[#061a4d] text-white">
        <div className="mx-auto grid max-w-[1800px] grid-cols-2 gap-x-4 gap-y-8 px-4 py-8 sm:px-6 md:gap-10 md:py-12 lg:grid-cols-[1.2fr_0.8fr_1fr_1.4fr] lg:px-12 xl:px-16 2xl:px-24">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-sky-100">
              Latest smartphones, genuine accessories and trusted repairs in Narukuru, Nellore.
            </p>
            <div className="mt-5 flex gap-4">
              {[Youtube, Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social link" className="text-sky-100 transition hover:text-yellow-400">
                  <Icon size={24} />
                </a>
              ))}
              <a href={WA} aria-label="WhatsApp" className="text-sky-100 transition hover:text-yellow-400">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick links</h4>
            <ul className="space-y-2.5 text-sm text-sky-100">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Our services</h4>
            <ul className="space-y-2.5 text-sm text-sky-100">
              {["Mobile Repair", "Screen Replacement", "Battery Replacement", "Software Support", "Accessories Support"].map((l) => (
                <li key={l}>
                  <a href="#services" className="transition hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="mb-4 font-bold">Stay connected</h4>
            <ul className="mb-4 space-y-2.5 text-sm text-sky-100">
              <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-yellow-400" />{ADDRESS}</li>
              <li className="flex items-center gap-2"><PhoneCall size={16} className="shrink-0 text-yellow-400" />{PHONE}</li>
            </ul>
            <p className="mb-3 text-sm text-sky-100">Get the latest offers and updates.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex overflow-hidden rounded-full bg-white p-1">
              <input
                type="tel"
                placeholder="Mobile number"
                className="min-w-0 flex-1 bg-transparent px-4 text-base text-slate-900 outline-none sm:text-sm"
              />
              <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-700 sm:px-5">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-2 px-4 pb-24 pt-4 text-xs text-sky-100 sm:px-6 sm:pb-4 lg:px-12 xl:px-16 2xl:px-24">
            <p>© {new Date().getFullYear()} {SHOP}. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Shop smart. Live better. <Heart size={14} className="fill-red-500 text-red-500" />
            </p>
          </div>
        </div>
      </footer>

      {/* ================= Floating contact buttons ================= */}
      <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:gap-3">
        <a href={TEL} aria-label="Call us" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b2a7a] text-white shadow-lg transition hover:scale-105 hover:bg-blue-900 sm:h-12 sm:w-12">
          <PhoneCall size={20} />
        </a>
        <a
          href={waLink(`Hi ${SHOP}, I have a question.`)}
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-105 hover:bg-green-600 sm:h-14 sm:w-14"
        >
          <img src={waIcon} alt="" className="h-full w-full rounded-full" />
        </a>
      </div>
    </div>
  );
}