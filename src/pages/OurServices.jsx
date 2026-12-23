// src/pages/OurServices.jsx
import { Link } from "react-router-dom";
import {
  Check, ArrowRight, PhoneCall, Home as HomeIcon, ChevronRight,
  ShieldCheck, Headphones, Zap, Handshake,
} from "lucide-react";
import TopBar from "./Topbar";
import waIcon from "../assets/W.png";
import imgCircuit from "../assets/W1.png";
import imgGuard from "../assets/W2.png";
import imgRepair from "../assets/W3.png";
import imgExchange from "../assets/W4.png";
import imgCracked from "../assets/W5.png";
import imgBench from "../assets/W6.png";

/* ---------- Shop details (keep in sync with Home.jsx) ---------- */
const SHOP = "SVC Mobiles";
const TEL = "tel:+918686858788";
const WA = "https://wa.me/918686858788";
const waLink = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;

/* same left/right edges as the other pages */
const WRAP = "mx-auto w-full max-w-[1392px] px-4 sm:px-6 lg:px-8";

/* ---------- Services ----------
   imgClass controls how each photo is cropped inside its tile.
   Buttons: "wa" opens WhatsApp with the message, "to" opens a page of your site. */
const SERVICES = [
  {
    id: "repair",
    title: "Mobile Repair Service",
    desc: "Quick & reliable repair for all mobile brands.",
    points: ["Screen Replacement", "Battery Replacement", "Other Hardware Issues"],
    img: imgRepair,
    imgClass: "object-center",
    cta: "Book Now",
    wa: "I want to book a mobile repair.",
  },
  {
    id: "guard",
    title: "Screen Guard & Tempered Glass",
    desc: "Protect your screen with premium quality.",
    points: ["Scratch Proof", "High Clarity", "Perfect Fit"],
    img: imgGuard,
    // zoomed from the top to hide the supplier's contact strip at the bottom
    imgClass: "object-center origin-top scale-[1.12]",
    cta: "Get Yours",
    wa: "I want a screen guard / tempered glass for my phone.",
  },
  {
    id: "accessories",
    title: "Accessories Service",
    desc: "Original accessories for your mobile.",
    points: ["Chargers & Cables", "Cases & Covers", "Other Accessories"],
    img: imgCracked,
    imgClass: "object-center",
    cta: "Shop Now",
    to: "/accessories",
  },
  {
    id: "exchange",
    title: "Exchange Offer",
    desc: "Upgrade to the latest smartphone easily.",
    points: ["Attractive Exchange Value", "Hassle-Free Process"],
    img: imgExchange,
    imgClass: "object-center",
    cta: "Explore",
    wa: "I want to know about the exchange offer.",
  },
  {
    id: "cleaning",
    title: "Mobile Cleaning Service",
    desc: "Keep your phone sparkling clean.",
    points: ["Deep Cleaning", "Safe & Professional"],
    img: imgCircuit,
    imgClass: "object-[30%_center]",
    cta: "Book Service",
    wa: "I want to book a mobile cleaning service.",
  },
  {
    id: "software",
    title: "Software Support",
    desc: "Get help with your phone software issues.",
    points: ["Software Update", "Settings Assistance"],
    img: imgBench,
    imgClass: "object-bottom",
    cta: "Get Help",
    wa: "I need help with my phone software.",
  },
];

const TRUST = [
  { icon: ShieldCheck, title: "100% Genuine", sub: "Service" },
  { icon: Headphones, title: "Expert Support", sub: "Always" },
  { icon: Zap, title: "Fast & Reliable", sub: "Service" },
  { icon: Handshake, title: "Customer First", sub: "Always" },
];

/* ---------- Card ---------- */
function ServiceCard({ s }) {
  const btn =
    "mt-4 inline-flex h-10 items-center gap-2 self-start rounded-full bg-yellow-400 px-5 text-sm font-bold text-slate-900 transition hover:bg-yellow-300 max-md:mt-3 max-md:h-9 max-md:w-full max-md:justify-center max-md:px-3 max-md:text-xs";

  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-lg max-md:gap-3 max-md:p-2.5">
      {/* photo tile */}
      <div className="relative min-h-44 w-28 shrink-0 self-stretch overflow-hidden rounded-xl bg-slate-50 max-sm:min-h-40 sm:w-44">
        <img
          src={s.img}
          alt={s.title}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${s.imgClass}`}
        />
      </div>

      {/* details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-lg font-extrabold leading-tight text-[#0b1f5c] max-md:text-[15px]">{s.title}</h3>
        <p className="mt-1 text-sm text-slate-700 max-md:text-xs">{s.desc}</p>

        <ul className="mt-2.5 space-y-1.5 max-md:mt-2 max-md:space-y-1">
          {s.points.map((pt) => (
            <li key={pt} className="flex items-center gap-2 text-sm text-slate-800 max-md:gap-1.5 max-md:text-xs">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white max-md:h-3.5 max-md:w-3.5">
                <Check size={11} strokeWidth={3} />
              </span>
              {pt}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex justify-end">
          {s.to ? (
            <Link to={s.to} className={btn}>
              {s.cta} <ArrowRight size={16} />
            </Link>
          ) : (
            <a
              href={waLink(`Hi ${SHOP}, ${s.wa}`)}
              target="_blank"
              rel="noreferrer"
              className={btn}
            >
              {s.cta} <ArrowRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------- Page ---------- */
export default function OurServices() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <TopBar />

      {/* ================= Banner (small & simple) ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#061a4d] via-[#0a2a80] to-[#030b2e] text-white">
        {/* soft blue glow on the right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/30 blur-3xl"
        />
        <div className={`${WRAP} relative z-10 py-5 max-sm:py-4 sm:py-6`}>
          <h1 className="text-3xl font-extrabold leading-none sm:text-4xl">
            Our <span className="text-yellow-400">Services</span>
          </h1>
          <p className="mt-1.5 text-base font-medium max-sm:text-sm sm:text-lg">Keep Your Mobile in Perfect Condition</p>
          <p className="mt-1 text-xs text-sky-100 sm:text-sm">Buy • Service • Upgrade – All Under One Roof</p>
        </div>
      </section>

      {/* ================= Breadcrumb ================= */}
      <nav aria-label="Breadcrumb" className={`${WRAP} flex items-center gap-2 pt-3 text-sm font-semibold max-md:px-3 max-md:text-xs`}>
        <HomeIcon size={18} />
        <Link to="/" className="hover:text-blue-700">Home</Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-blue-700">Our Services</span>
      </nav>

      {/* ================= Services grid ================= */}
      <main className={`${WRAP} py-4 max-md:px-3 max-md:py-3`}>
        <div className="grid gap-4 max-md:gap-3 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </div>

        {/* ================= Trust strip ================= */}
        <div className="mt-6 grid grid-cols-2 gap-y-5 rounded-3xl bg-[#0b2a7a] px-4 py-5 text-white max-md:mt-4 max-md:gap-2 max-md:rounded-2xl max-md:px-2 max-md:py-2 sm:px-8 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/25">
          {TRUST.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center justify-center gap-3 px-2 max-md:flex-col max-md:gap-1 max-md:rounded-xl max-md:bg-white/10 max-md:py-3 max-md:text-center">
              <Icon size={34} strokeWidth={1.6} className="shrink-0 text-yellow-400 max-md:h-7 max-md:w-7" aria-hidden="true" />
              <p className="leading-tight">
                <span className="block text-base font-extrabold max-md:text-[13px] sm:text-lg">{title}</span>
                <span className="block text-sm text-sky-100 max-md:text-xs">{sub}</span>
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* extra space on phones so the floating buttons don't cover the trust strip */}
      <div className="h-16 max-md:h-28" />

      {/* ================= Floating contact buttons ================= */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 max-md:bottom-3 max-md:right-3 max-md:gap-2">
        <a
          href={TEL}
          aria-label="Call us"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b2a7a] text-white shadow-lg transition hover:scale-105 hover:bg-blue-900 max-md:h-11 max-md:w-11"
        >
          <PhoneCall size={22} />
        </a>
        <a
          href={waLink(`Hi ${SHOP}, I have a question.`)}
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2f9e5e] text-white shadow-xl transition hover:scale-105 hover:bg-[#27884f] max-md:h-11 max-md:w-11"
        >
          <img src={waIcon} alt="" className="h-14 w-14 rounded-full max-md:h-11 max-md:w-11" />
        </a>
      </div>
    </div>
  );
}