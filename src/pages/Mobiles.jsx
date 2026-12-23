// src/pages/Mobiles.jsx
import { useMemo, useState } from "react";
import {
  Filter, Heart, Star, ChevronDown, ChevronLeft, ChevronRight,
  LayoutGrid, List, PhoneCall, ShieldCheck, BadgeCheck, Truck, Wallet, X,
} from "lucide-react";
import * as Si from "react-icons/si";
import TopBar from "./Topbar";
import heroBg from "../assets/bg6.png"; // transparent bg6.png
import imgIphone from "../assets/M1.png";
import imgGalaxy from "../assets/M2.png";
import imgOnePlus from "../assets/M3.png";
import imgVivo from "../assets/M4.png";
import waIcon from "../assets/W.png";

/* ---------- Shop details (keep in sync with Home.jsx) ---------- */
const SHOP = "SVC Mobiles";
const TEL = "tel:+918686858788";
const WA = "https://wa.me/918686858788";
const waLink = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;
const inr = (n) => n.toLocaleString("en-IN");

/* softer WhatsApp green (change here to tune the colour everywhere) */
const WA_BG = "bg-[#2f9e5e] hover:bg-[#27884f]";

/* Left/right edges. On a normal laptop screen this puts the banner text and the
   sidebar exactly under the navbar logo. If your TopBar uses a different
   max-width / padding, copy the same classes here. */
const WRAP = "mx-auto w-full max-w-[1392px] px-4 sm:px-6 lg:px-8";

/* ---------- Data ---------- */
const PRODUCTS = [
  { id: 1, tag: "New", brand: "Apple", name: "iPhone 16", spec: "128 GB", img: imgIphone, rating: 4.8, price: 79999, mrp: 89999, condition: "New" },
  { id: 2, tag: "Popular", brand: "Samsung", name: "Samsung Galaxy S25 Ultra", spec: "256 GB", img: imgGalaxy, rating: 4.9, price: 129999, mrp: 139999, condition: "New" },
  { id: 3, tag: "New", brand: "OnePlus", name: "OnePlus 13", spec: "256 GB", img: imgOnePlus, rating: 4.7, price: 69999, mrp: 74999, condition: "New" },
  { id: 4, tag: "Popular", brand: "Vivo", name: "Vivo V40", spec: "256 GB", img: imgVivo, rating: 4.6, price: 49999, mrp: 54999, condition: "New" },
  { id: 5, tag: "New", brand: "Realme", name: "Realme 14 Pro", spec: "256 GB", img: imgVivo, rating: 4.6, price: 42999, mrp: 46999, condition: "New" },
  { id: 6, tag: "Popular", brand: "iQOO", name: "iQOO 13", spec: "256 GB", img: imgOnePlus, rating: 4.7, price: 57999, mrp: 62999, condition: "New" },
  { id: 7, tag: "New", brand: "Redmi", name: "Redmi Note 14", spec: "256 GB", img: imgGalaxy, rating: 4.5, price: 24999, mrp: 27999, condition: "New" },
  { id: 8, tag: "Popular", brand: "Nothing", name: "Nothing Phone (3)", spec: "256 GB", img: imgIphone, rating: 4.6, price: 59999, mrp: 64999, condition: "New" },
  { id: 9, tag: "Popular", brand: "Apple", name: "iPhone 14", spec: "128 GB", img: imgIphone, rating: 4.7, price: 44999, mrp: 59999, condition: "Used" },
  { id: 10, tag: "New", brand: "Samsung", name: "Samsung Galaxy A56", spec: "128 GB", img: imgGalaxy, rating: 4.4, price: 38999, mrp: 41999, condition: "New" },
  { id: 11, tag: "Popular", brand: "Vivo", name: "Vivo Y29", spec: "128 GB", img: imgVivo, rating: 4.3, price: 9999, mrp: 11999, condition: "New" },
  { id: 12, tag: "New", brand: "OnePlus", name: "OnePlus Nord CE4", spec: "128 GB", img: imgOnePlus, rating: 4.4, price: 18999, mrp: 20999, condition: "Used" },
];

const BRAND_CHIPS = [
  { name: "Apple", label: "iPhone", icon: "SiApple", color: "#111111" },
  { name: "Samsung", label: "Samsung", icon: "SiSamsung", color: "#1428A0" },
  { name: "OnePlus", label: "OnePlus", icon: "SiOneplus", color: "#F5010C" },
  { name: "Vivo", label: "Vivo", icon: "SiVivo", color: "#415FFF" },
  { name: "Realme", label: "Realme", icon: "SiRealme", color: "#F5B400" },
];

const PRICE_RANGES = [
  { id: "u10", label: "Under ₹10,000", test: (p) => p < 10000 },
  { id: "10-20", label: "₹10,000 – ₹20,000", test: (p) => p >= 10000 && p <= 20000 },
  { id: "20-40", label: "₹20,000 – ₹40,000", test: (p) => p > 20000 && p <= 40000 },
  { id: "o40", label: "Above ₹40,000", test: (p) => p > 40000 },
];

const SORTS = [
  { id: "newest", label: "Newest First" },
  { id: "low", label: "Price: Low to High" },
  { id: "high", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

const PERKS = [
  { icon: ShieldCheck, text: "100% Genuine" },
  { icon: BadgeCheck, text: "Brand Warranty" },
  { icon: Wallet, text: "Easy EMI" },
  { icon: Truck, text: "Quick Delivery" },
];

const PER_PAGE = [4, 8, 12];

const EMPTY_FILTERS = { brands: [], price: "", conditions: [] };

/* ---------- Small components ---------- */

/* Brand logo if react-icons has it, otherwise the brand name in the brand colour */
function BrandMark({ label, icon, color }) {
  const Logo = Si[icon];
  if (Logo) return <Logo size={22} color={color} />;
  return <span style={{ color }} className="text-base font-extrabold">{label}</span>;
}

function FilterGroup({ title, children }) {
  return (
    <div className="border-t border-slate-100 px-5 py-3.5 first:border-t-0">
      <h3 className="mb-2.5 text-base font-extrabold text-slate-900">{title}</h3>
      <div className="space-y-2 max-md:grid max-md:grid-cols-2 max-md:gap-3 max-md:space-y-0">{children}</div>
    </div>
  );
}

function Check({ checked, onChange, children, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-800">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-slate-300 accent-blue-700"
      />
      <span>
        {children}
        {count !== undefined && <span className="ml-1 text-slate-500">({count})</span>}
      </span>
    </label>
  );
}

function Radio({ checked, onChange, children }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-800">
      <input
        type="radio"
        name="price"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-blue-700"
      />
      <span>{children}</span>
    </label>
  );
}

/* Product card
   grid view : image tile on top (takes any spare height), then name, spec + rating,
               price, saving and button - every card lines up the same way
   list view : image tile on the left, details on the right (also on phones) */
function ProductCard({ p, list, saved, onSave }) {
  const save = p.mrp - p.price;
  const tagStyle = p.tag === "New" ? "bg-yellow-400 text-slate-900" : "bg-blue-600 text-white";

  return (
    <article
      className={`flex min-w-0 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-xl max-md:p-2 ${
        list ? "flex-col gap-4 max-sm:flex-row max-sm:gap-3 sm:flex-row" : "flex-col"
      }`}
    >
      {/* image tile */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-slate-50 ${
          list ? "min-h-44 max-sm:min-h-0 max-sm:w-28 max-sm:shrink-0 sm:w-60 sm:shrink-0" : "min-h-[9.5rem] flex-1 max-md:min-h-[8rem]"
        }`}
      >
        <span className={`absolute left-2 top-2 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold max-md:left-1.5 max-md:top-1.5 max-md:px-2 max-md:text-[10px] ${tagStyle}`}>
          {p.tag}
        </span>
        <button
          onClick={() => onSave(p.id)}
          aria-label={`Save ${p.name}`}
          aria-pressed={saved}
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-700 shadow transition hover:scale-110 max-md:right-1.5 max-md:top-1.5 max-md:h-7 max-md:w-7"
        >
          <Heart size={17} className={saved ? "fill-red-500 text-red-500" : ""} />
        </button>
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className={`w-full object-contain mix-blend-multiply ${list ? "h-40 max-sm:h-28" : "h-36 px-6 max-md:h-28 max-md:px-3 max-md:pt-4"}`}
        />
      </div>

      {/* details */}
      <div className={`flex min-w-0 flex-col ${list ? "flex-1 justify-between" : "pt-3 max-md:pt-2"}`}>
        <div>
          <h3
            className={`line-clamp-2 text-[15px] font-bold leading-tight text-slate-900 max-md:text-[13px] ${
              list ? "" : "min-h-[2.5rem] max-md:min-h-[2.1rem]"
            }`}
          >
            {p.name}
          </h3>

          <div className="mt-1.5 flex items-center justify-between gap-2 text-sm max-md:mt-1 max-md:gap-1 max-md:text-xs">
            <span className="flex items-center gap-2 font-semibold text-slate-600 max-md:gap-1">
              {p.spec}
              {p.condition === "Used" && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 max-md:px-1 max-md:text-[10px]">
                  Used
                </span>
              )}
            </span>
            <span className="flex items-center gap-1 font-semibold text-slate-700">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              {p.rating}
            </span>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2 whitespace-nowrap max-md:mt-2 max-md:flex-wrap max-md:gap-x-1.5 max-md:gap-y-0.5">
            <span className="text-xl font-extrabold leading-none text-slate-900 max-md:text-base">₹{inr(p.price)}</span>
            <span className="text-xs text-slate-400 line-through max-md:text-[11px]">₹{inr(p.mrp)}</span>
          </div>

          <span className="mt-2 inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700 max-md:mt-1.5 max-md:px-2 max-md:text-[10px]">
            You save ₹{inr(save)}
          </span>
        </div>

        <a
          href={waLink(`Hi ${SHOP}, I'd like details on the ${p.name} (${p.spec}).`)}
          target="_blank"
          rel="noreferrer"
          className={`mt-3 flex items-center justify-center gap-2 rounded-full py-2.5 font-bold text-white transition max-md:mt-2 max-md:gap-1.5 max-md:py-2 max-md:text-xs ${WA_BG}`}
        >
          <img src={waIcon} alt="" className="h-6 w-6 rounded-full max-md:h-5 max-md:w-5" /> WhatsApp
        </a>
      </div>
    </article>
  );
}

/* ---------- Page ---------- */
export default function Mobiles() {
  const [draft, setDraft] = useState(EMPTY_FILTERS);     // what the sidebar shows
  const [applied, setApplied] = useState(EMPTY_FILTERS); // what is actually filtering
  const [sort, setSort] = useState("newest");
  const [perPage, setPerPage] = useState(8);
  const [page, setPage] = useState(1);
  const [view, setView] = useState("grid");
  const [saved, setSaved] = useState([]);
  const [sheetOpen, setSheetOpen] = useState(false); // phone filter panel

  const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  /* brand list and counts come from the data, so they never go out of date */
  const brands = useMemo(() => {
    const counts = {};
    PRODUCTS.forEach((p) => { counts[p.brand] = (counts[p.brand] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, []);

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === applied.price);
    const list = PRODUCTS.filter(
      (p) =>
        (!applied.brands.length || applied.brands.includes(p.brand)) &&
        (!range || range.test(p.price)) &&
        (!applied.conditions.length || applied.conditions.includes(p.condition))
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [applied, sort]);

  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pages);
  const visible = results.slice((current - 1) * perPage, current * perPage);

  const apply = () => { setApplied(draft); setPage(1); setSheetOpen(false); };
  const clear = () => { setDraft(EMPTY_FILTERS); setApplied(EMPTY_FILTERS); setPage(1); };

  const activeCount = applied.brands.length + applied.conditions.length + (applied.price ? 1 : 0);

  /* top brand chips filter straight away */
  const chipBrand = (name) => {
    const next = { ...applied, brands: toggle(applied.brands, name) };
    setApplied(next);
    setDraft(next);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 max-md:pb-20">
      <TopBar />

      {/* ================= Banner ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#051646] via-[#0a2a80] to-[#0b3bb5] text-white">
        {/* light dot texture on the left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            WebkitMaskImage: "linear-gradient(to right, black 0%, transparent 60%)",
            maskImage: "linear-gradient(to right, black 0%, transparent 60%)",
          }}
        />

        <div className={`${WRAP} relative z-10`}>
          <div className="flex flex-col items-center gap-6 py-8 max-md:flex-row max-md:justify-between max-md:gap-2 max-md:py-5 md:flex-row md:justify-between lg:py-9">
            {/* Left: text (starts exactly under the logo) */}
            <div className="shrink-0 text-center max-md:min-w-0 max-md:flex-1 max-md:shrink max-md:text-left md:text-left">
              <h1 className="text-5xl font-extrabold leading-none max-sm:text-3xl sm:text-6xl lg:text-7xl">Mobiles</h1>
              <p className="mt-2 text-2xl font-medium max-sm:text-base sm:text-3xl">
                Smart Choice. <span className="font-extrabold text-sky-300 max-sm:block">Better Life.</span>
              </p>
              <p className="mt-2 text-sm text-sky-100 max-sm:text-xs sm:text-base">
                Explore the latest smartphones at the best prices
              </p>

              {/* small screens: perks as chips under the text */}
              <ul className="mt-5 hidden flex-wrap gap-2.5 md:flex xl:hidden">
                {PERKS.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold backdrop-blur"
                  >
                    <Icon size={16} className="text-yellow-300" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle (large screens): perks fill the gap between text and phones */}
            <ul className="mx-auto hidden w-full min-w-0 flex-1 grid-cols-2 gap-3 xl:grid xl:max-w-[440px]">
              {PERKS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-yellow-400/20 text-yellow-300">
                    <Icon size={20} />
                  </span>
                  <span className="text-sm font-bold leading-tight">{text}</span>
                </li>
              ))}
            </ul>

            {/* Right: phones - fully inside the banner, nothing is cut off */}
            <div className="relative shrink-0 max-md:flex max-md:w-[42%] max-md:justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[118%] w-[135%] -translate-x-1/2 -translate-y-1/2 -rotate-[12deg] rounded-[50%] border-[3px] border-sky-300/50 shadow-[0_0_40px_rgba(56,189,248,0.5)] md:block"
              />
              <img
                src={heroBg}
                alt="Latest smartphones"
                className="relative h-44 w-auto max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)] max-sm:h-32 sm:h-52 lg:h-60 xl:h-64"
              />
            </div>
          </div>

          {/* phones only: perks in one neat row */}
          <ul className="grid grid-cols-4 gap-2 pb-4 md:hidden">
            {PERKS.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex flex-col items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-1 py-2 text-center text-[10px] font-semibold leading-tight"
              >
                <Icon size={18} className="text-yellow-300" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= Filters + products ================= */}
      <div className={`${WRAP} grid gap-x-5 gap-y-6 py-6 max-md:grid-cols-1 max-md:gap-y-4 max-md:px-3 max-md:py-4 lg:grid-cols-[250px_1fr]`}>
        {/* phones only: dark backdrop behind the filter panel */}
        {sheetOpen && (
          <div
            aria-hidden="true"
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/60 md:hidden"
          />
        )}

        {/* ---- Sidebar (bottom panel on phones) ---- */}
        <aside
          className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-[60] max-md:max-h-[80vh] max-md:overflow-y-auto max-md:rounded-b-none lg:col-start-1 lg:row-start-1 ${
            sheetOpen ? "" : "max-md:hidden"
          }`}
        >
          <div className="flex items-center gap-3 bg-slate-50 px-5 py-3.5 max-md:sticky max-md:top-0 max-md:z-10">
            <Filter size={24} className="fill-yellow-400 text-yellow-500" />
            <h2 className="text-base font-extrabold text-blue-900">Filter Products</h2>
            <button
              onClick={() => setSheetOpen(false)}
              aria-label="Close filters"
              className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-white shadow ring-1 ring-slate-200 md:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <FilterGroup title="Brand">
            {brands.map(([name, count]) => (
              <Check
                key={name}
                count={count}
                checked={draft.brands.includes(name)}
                onChange={() => setDraft({ ...draft, brands: toggle(draft.brands, name) })}
              >
                {name}
              </Check>
            ))}
          </FilterGroup>

          <FilterGroup title="Price Range">
            {PRICE_RANGES.map((r) => (
              <Radio
                key={r.id}
                checked={draft.price === r.id}
                onChange={() => setDraft({ ...draft, price: r.id })}
              >
                {r.label}
              </Radio>
            ))}
          </FilterGroup>

          <FilterGroup title="Condition">
            {["New", "Used"].map((c) => (
              <Check
                key={c}
                checked={draft.conditions.includes(c)}
                onChange={() => setDraft({ ...draft, conditions: toggle(draft.conditions, c) })}
              >
                {c}
              </Check>
            ))}
          </FilterGroup>

          <div className="mt-auto space-y-2 p-4 pt-3 max-md:sticky max-md:bottom-0 max-md:border-t max-md:border-slate-100 max-md:bg-white">
            <button
              onClick={apply}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 py-2.5 font-bold text-slate-900 transition hover:bg-yellow-300"
            >
              <Filter size={17} /> Apply Filters
            </button>
            <button onClick={clear} className="w-full text-center text-sm font-semibold text-blue-700 hover:underline">
              Clear all
            </button>
          </div>
        </aside>

        {/* ---- Main ---- */}
        <main className="flex min-w-0 flex-col lg:col-start-2 lg:row-start-1">
          {/* brand chips: swipe sideways on phones */}
          <div className="mb-4 grid grid-cols-2 gap-3 max-md:mb-3 max-md:flex max-md:gap-2 max-md:overflow-x-auto max-md:pb-1 max-md:[scrollbar-width:none] sm:grid-cols-3 xl:grid-cols-5">
            {BRAND_CHIPS.map((b) => {
              const active = applied.brands.includes(b.name);
              return (
                <button
                  key={b.name}
                  onClick={() => chipBrand(b.name)}
                  aria-pressed={active}
                  className={`flex h-12 items-center justify-center gap-3 rounded-2xl border bg-white font-semibold shadow-sm transition hover:shadow-md max-md:h-10 max-md:shrink-0 max-md:gap-2 max-md:rounded-full max-md:px-4 max-md:text-sm ${
                    active ? "border-blue-600 ring-2 ring-blue-200 max-md:ring-inset" : "border-slate-200"
                  }`}
                >
                  <BrandMark {...b} />
                  <span>{b.label}</span>
                </button>
              );
            })}
          </div>

          {/* toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 max-md:mb-3 max-md:gap-2">
            {/* phones only: open filters */}
            <button
              onClick={() => { setDraft(applied); setSheetOpen(true); }}
              className="flex h-10 items-center gap-2 rounded-xl bg-yellow-400 px-4 text-sm font-bold md:hidden"
            >
              <Filter size={16} /> Filters{activeCount > 0 && ` (${activeCount})`}
            </button>

            <label className="flex items-center gap-3 text-sm font-bold max-md:min-w-0 max-md:flex-1">
              <span className="max-md:sr-only">Sort by:</span>
              <span className="relative max-md:w-full">
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-4 pr-10 text-sm font-semibold outline-none focus:border-blue-500 max-md:h-10 max-md:w-full"
                >
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </span>
            </label>

            <p className="hidden text-sm text-slate-500 md:block">
              {results.length} {results.length === 1 ? "phone" : "phones"} found
            </p>

            <div className="flex items-center gap-3 max-md:w-full max-md:gap-2">
              <p className="mr-auto text-sm text-slate-500 md:hidden">
                {results.length} {results.length === 1 ? "phone" : "phones"}
              </p>
              <label className="flex items-center gap-3 text-sm font-bold">
                <span className="max-md:sr-only">Show:</span>
                <span className="relative">
                  <select
                    value={perPage}
                    onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}
                    className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-4 pr-10 text-sm font-semibold outline-none focus:border-blue-500 max-md:pl-3 max-md:pr-8"
                  >
                    {PER_PAGE.map((n) => <option key={n} value={n}>{n} per page</option>)}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 max-md:right-2" />
                </span>
              </label>
              <button
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${view === "grid" ? "bg-blue-600 text-white" : "bg-white text-blue-700 ring-1 ring-slate-200"}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${view === "list" ? "bg-blue-600 text-white" : "bg-white text-blue-700 ring-1 ring-slate-200"}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          {/* products: rows share the free height, so the last row ends on the same line as the sidebar */}
          {visible.length === 0 ? (
            <div className="flex-1 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center max-md:p-6">
              <p className="text-lg font-bold">No phones match these filters</p>
              <p className="mt-1 text-sm text-slate-500">Try removing a filter, or message us and we will find one for you.</p>
              <button onClick={clear} className="mt-4 rounded-full bg-yellow-400 px-6 py-2.5 font-bold hover:bg-yellow-300">
                Clear filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid flex-1 auto-rows-fr gap-4 max-md:grid-cols-2 max-md:gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid flex-1 auto-rows-fr gap-4 max-md:gap-2.5"
              }
            >
              {visible.map((p) => (
                <ProductCard
                  key={p.id}
                  p={p}
                  list={view === "list"}
                  saved={saved.includes(p.id)}
                  onSave={(id) => setSaved(toggle(saved, id))}
                />
              ))}
            </div>
          )}
        </main>

        {/* ---- Pagination (under the cards, outside the aligned block) ---- */}
        {pages > 1 && (
          <nav
            className="flex items-center justify-center gap-3 max-md:flex-wrap max-md:gap-2 lg:col-start-2 lg:row-start-2"
            aria-label="Pagination"
          >
            <button
              onClick={() => setPage(Math.max(1, current - 1))}
              disabled={current === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft size={20} />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                aria-current={n === current ? "page" : undefined}
                className={`h-10 w-10 rounded-full font-bold shadow ring-1 ring-slate-200 transition ${
                  n === current ? "bg-yellow-400 text-slate-900 ring-yellow-400" : "bg-white hover:bg-slate-50"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(pages, current + 1))}
              disabled={current === pages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight size={20} />
            </button>
          </nav>
        )}
      </div>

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