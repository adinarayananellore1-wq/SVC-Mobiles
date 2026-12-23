// src/pages/Accessories.jsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Filter, Heart, Star, ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, List,
  PhoneCall, Home as HomeIcon, X,
  Smartphone, Zap, Plug, ShieldCheck, Headphones, Package,
} from "lucide-react";
import TopBar from "./Topbar";
import waIcon from "../assets/W.png";

/* ---------- Images (put these files in src/assets) ---------- */
import bannerAcc from "../assets/c9.png";   // banner: earbuds, charger, cable, car holder
import imgCharger from "../assets/c1.png";  // 33W charger
import imgCable from "../assets/c2.png";    // Type-C cable
import imgCase from "../assets/c3.png";     // transparent case
import imgGuard from "../assets/c4.png";    // screen guard
import imgTws from "../assets/c5.png";      // TWS earbuds
import imgNeckband from "../assets/c6.png"; // neckband
import imgHolder from "../assets/c7.png";   // car holder
import imgPower from "../assets/c8.png";    // power bank

/* ---------- Shop details (keep in sync with Home.jsx) ---------- */
const SHOP = "SVC Mobiles";
const TEL = "tel:+919876543210";
const WA = "https://wa.me/9198686858788";
const waLink = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;
const inr = (n) => n.toLocaleString("en-IN");
const pctOff = (mrp, price) => Math.round(((mrp - price) / mrp) * 100);

/* softer WhatsApp green (change here to tune the colour everywhere) */
const WA_BG = "bg-[#2f9e5e] hover:bg-[#27884f]";

/* Left/right edges - same as Mobiles.jsx, so the banner text and the sidebar sit
   exactly under the navbar logo. */
const WRAP = "mx-auto w-full max-w-[1392px] px-4 sm:px-6 lg:px-8";

/* ---------- Data ---------- */
const CATEGORY_ICON = {
  "Mobile Cases": Smartphone,
  "Chargers & Adapters": Zap,
  Cables: Plug,
  "Screen Guards": ShieldCheck,
  "Headphones & Earphones": Headphones,
  Others: Package,
};

const PRODUCTS = [
  { id: 1, name: "33W Super Fast Charger", category: "Chargers & Adapters", img: imgCharger, rating: 4.7, price: 599, mrp: 999 },
  { id: 2, name: "Type-C Fast Charging Cable (1.5m)", category: "Cables", img: imgCable, rating: 4.6, price: 299, mrp: 499 },
  { id: 3, name: "Transparent Mobile Case", category: "Mobile Cases", img: imgCase, rating: 4.7, price: 199, mrp: 299 },
  { id: 4, name: "Tempered Glass Screen Guard", category: "Screen Guards", img: imgGuard, rating: 4.6, price: 149, mrp: 249 },
  { id: 5, name: "TWS Wireless Earbuds", category: "Headphones & Earphones", img: imgTws, rating: 4.7, price: 1499, mrp: 2499 },
  { id: 6, name: "Bluetooth Neckband Earphones", category: "Headphones & Earphones", img: imgNeckband, rating: 4.6, price: 799, mrp: 1299 },
  { id: 7, name: "Car Mobile Holder", category: "Others", img: imgHolder, rating: 4.7, price: 399, mrp: 699 },
  { id: 8, name: "10000mAh Power Bank", category: "Others", img: imgPower, rating: 4.6, price: 999, mrp: 1499 },
  { id: 9, name: "20W Wireless Charger", category: "Chargers & Adapters", img: imgCharger, rating: 4.4, price: 1299, mrp: 1999 },
  { id: 10, name: "Silicone Back Cover", category: "Mobile Cases", img: imgCase, rating: 4.5, price: 249, mrp: 399 },
  { id: 11, name: "USB-C to Lightning Cable", category: "Cables", img: imgCable, rating: 4.5, price: 399, mrp: 699 },
  { id: 12, name: "Wired Earphones with Mic", category: "Headphones & Earphones", img: imgNeckband, rating: 4.3, price: 299, mrp: 499 },
];

const PRICE_RANGES = [
  { id: "u500", label: "Under ₹500", test: (p) => p < 500 },
  { id: "500-1000", label: "₹500 – ₹1,000", test: (p) => p >= 500 && p <= 1000 },
  { id: "1000-2000", label: "₹1,000 – ₹2,000", test: (p) => p > 1000 && p <= 2000 },
  { id: "o2000", label: "Above ₹2,000", test: (p) => p > 2000 },
];

const SORTS = [
  { id: "popular", label: "Popular First" },
  { id: "low", label: "Price: Low to High" },
  { id: "high", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

const PER_PAGE = [4, 8, 12];

/* ---------- Small components ---------- */
function FilterGroup({ title, children }) {
  return (
    <div className="border-t border-slate-100 px-5 py-3 first:border-t-0">
      <h3 className="mb-2 text-base font-extrabold text-slate-900">{title}</h3>
      <div className="space-y-2 max-md:grid max-md:grid-cols-2 max-md:gap-3 max-md:space-y-0">{children}</div>
    </div>
  );
}

/* Compact product card
   grid view : fixed-height image tile, name, rating + category, price + saving, one WhatsApp button
   list view : image tile on the left, details on the right (also on phones) */
function ProductCard({ p, list, saved, onSave }) {
  const Icon = CATEGORY_ICON[p.category] || Package;
  const off = pctOff(p.mrp, p.price);

  return (
    <article
      className={`flex min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-lg max-md:p-2 ${
        list ? "flex-col gap-4 max-sm:flex-row max-sm:gap-3 sm:flex-row" : "flex-col"
      }`}
    >
      {/* image tile */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-slate-50 ${
          list ? "h-36 max-sm:h-auto max-sm:w-28 max-sm:shrink-0 sm:w-52 sm:shrink-0" : "h-32 max-md:h-28"
        }`}
      >
        <span className="absolute left-2 top-2 z-10 rounded-full bg-green-600 px-2.5 py-0.5 text-[11px] font-bold text-white max-md:left-1.5 max-md:top-1.5 max-md:px-2 max-md:text-[10px]">
          {off}% off
        </span>
        <button
          onClick={() => onSave(p.id)}
          aria-label={`Save ${p.name}`}
          aria-pressed={saved}
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-700 shadow transition hover:scale-110 max-md:right-1.5 max-md:top-1.5 max-md:h-7 max-md:w-7"
        >
          <Heart size={17} className={saved ? "fill-red-500 text-red-500" : ""} />
        </button>

        {p.img ? (
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            className={`w-full object-contain mix-blend-multiply ${list ? "h-28 max-sm:h-24" : "h-24 px-6 max-md:h-20 max-md:px-3"}`}
          />
        ) : (
          <Icon size={list ? 48 : 40} strokeWidth={1.5} className="text-blue-300" aria-hidden="true" />
        )}
      </div>

      {/* details */}
      <div className={`flex min-w-0 flex-1 flex-col justify-between ${list ? "" : "pt-2.5 max-md:pt-2"}`}>
        <div>
          <h3
            className={`line-clamp-2 text-[15px] font-bold leading-tight text-slate-900 max-md:text-[13px] ${
              list ? "" : "min-h-[2.5rem] max-md:min-h-[2.1rem]"
            }`}
          >
            {p.name}
          </h3>

          <div className="mt-1 flex items-center justify-between gap-2 text-sm max-md:gap-1 max-md:text-xs">
            <span className="flex shrink-0 items-center gap-1 font-semibold text-slate-700">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              {p.rating}
            </span>
            <span className="truncate text-xs font-semibold text-slate-500 max-md:text-[10px]">{p.category}</span>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 max-md:gap-x-1.5">
            <span className="text-xl font-extrabold leading-none text-slate-900 max-md:text-base">₹{inr(p.price)}</span>
            <span className="text-xs text-slate-400 line-through max-md:text-[11px]">₹{inr(p.mrp)}</span>
            <span className="text-xs font-semibold text-green-700 max-md:w-full max-md:text-[11px]">Save ₹{inr(p.mrp - p.price)}</span>
          </div>
        </div>

        {/* only one button: Buy on WhatsApp */}
        <a
          href={waLink(`Hi ${SHOP}, I want to buy the ${p.name} (₹${inr(p.price)}).`)}
          target="_blank"
          rel="noreferrer"
          className={`mt-3 flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-bold text-white transition max-md:mt-2 max-md:h-9 max-md:gap-1.5 max-md:px-1 max-md:text-xs ${WA_BG} ${
            list ? "sm:w-56" : ""
          }`}
        >
          <img src={waIcon} alt="" className="h-5 w-5 shrink-0 rounded-full max-md:h-4 max-md:w-4" /> Buy on WhatsApp
        </a>
      </div>
    </article>
  );
}

/* ---------- Page ---------- */
export default function Accessories() {
  const [categories, setCategories] = useState([]);
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("popular");
  const [perPage, setPerPage] = useState(8);
  const [page, setPage] = useState(1);
  const [view, setView] = useState("grid");
  const [saved, setSaved] = useState([]);
  const [sheetOpen, setSheetOpen] = useState(false); // phone filter panel

  const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  /* category list and counts come from the data */
  const categoryList = useMemo(() => {
    const counts = {};
    PRODUCTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return Object.keys(CATEGORY_ICON)
      .filter((c) => counts[c])
      .map((c) => [c, counts[c]]);
  }, []);

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === price);
    const list = PRODUCTS.filter(
      (p) => (!categories.length || categories.includes(p.category)) && (!range || range.test(p.price))
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [categories, price, sort]);

  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pages);
  const visible = results.slice((current - 1) * perPage, current * perPage);

  const clear = () => { setCategories([]); setPrice(""); setPage(1); };

  const activeCount = categories.length + (price ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 max-md:pb-16">
      <TopBar />

      {/* ================= Banner (small & simple) ================= */}
      <section className="overflow-hidden bg-gradient-to-r from-[#061a4d] via-[#030b2e] to-black text-white">
        <div className={WRAP}>
          <div className="flex items-center justify-between gap-4 py-4 max-sm:gap-2 sm:py-5">
            <div className="max-sm:shrink-0">
              <h1 className="text-3xl font-extrabold leading-none sm:text-4xl">Accessories</h1>
              <p className="mt-1.5 text-base font-medium max-sm:text-sm sm:text-lg">
                Upgrade Your <span className="font-extrabold text-yellow-400 max-sm:block">Mobile Experience</span>
              </p>
              <p className="mt-1 hidden text-xs text-sky-100 sm:block sm:text-sm">
                Top Quality <span className="mx-1.5 text-sky-300">|</span> Best Prices{" "}
                <span className="mx-1.5 text-sky-300">|</span> Great Deals
              </p>
            </div>

            <img
              src={bannerAcc}
              alt="Earbuds, charger, cable and car holder"
              className="h-16 w-auto max-w-[50%] object-contain max-sm:h-20 max-sm:min-w-0 sm:h-20 lg:h-24"
              style={{
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 14%, black 90%, transparent 100%)",
                maskImage: "linear-gradient(to right, transparent 0%, black 14%, black 90%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ================= Breadcrumb ================= */}
      <nav aria-label="Breadcrumb" className={`${WRAP} flex items-center gap-2 pt-3 text-sm font-semibold max-md:px-3 max-md:text-xs`}>
        <HomeIcon size={18} />
        <Link to="/" className="hover:text-blue-700">Home</Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-blue-700">Accessories</span>
      </nav>

      {/* ================= Filters + products ================= */}
      <div className={`${WRAP} grid gap-x-5 gap-y-6 py-4 pb-16 max-md:grid-cols-1 max-md:gap-y-4 max-md:px-3 max-md:py-3 lg:grid-cols-[250px_1fr]`}>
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
          <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 max-md:sticky max-md:top-0 max-md:z-10">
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

          <FilterGroup title="Category">
            {categoryList.map(([name, count]) => (
              <label key={name} className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={categories.includes(name)}
                  onChange={() => { setCategories(toggle(categories, name)); setPage(1); }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-700"
                />
                <span>
                  {name} <span className="text-slate-500">({count})</span>
                </span>
              </label>
            ))}
          </FilterGroup>

          <FilterGroup title="Price Range">
            {PRICE_RANGES.map((r) => (
              <label key={r.id} className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-800">
                <input
                  type="radio"
                  name="price"
                  checked={price === r.id}
                  onChange={() => { setPrice(r.id); setPage(1); }}
                  className="h-4 w-4 accent-blue-700"
                />
                {r.label}
              </label>
            ))}
          </FilterGroup>

          <div className="mt-auto p-4 pt-3 max-md:sticky max-md:bottom-0 max-md:flex max-md:gap-2 max-md:border-t max-md:border-slate-100 max-md:bg-white">
            <button
              onClick={clear}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 py-2.5 font-bold text-slate-900 transition hover:bg-yellow-300 max-md:bg-slate-100"
            >
              <X size={17} /> Clear Filters
            </button>
            <button
              onClick={() => setSheetOpen(false)}
              className="w-full rounded-full bg-yellow-400 py-2.5 font-bold text-slate-900 md:hidden"
            >
              Show {results.length} {results.length === 1 ? "item" : "items"}
            </button>
          </div>
        </aside>

        {/* ---- Main ---- */}
        <main className="flex min-w-0 flex-col lg:col-start-2 lg:row-start-1">
          {/* toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 max-md:mb-3 max-md:gap-2">
            {/* phones only: open filters */}
            <button
              onClick={() => setSheetOpen(true)}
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
              {results.length} {results.length === 1 ? "item" : "items"} found
            </p>

            <div className="flex items-center gap-3 max-md:w-full max-md:gap-2">
              <p className="mr-auto text-sm text-slate-500 md:hidden">
                {results.length} {results.length === 1 ? "item" : "items"}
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

          {/* products */}
          {visible.length === 0 ? (
            <div className="flex-1 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center max-md:p-6">
              <p className="text-lg font-bold">No accessories match these filters</p>
              <p className="mt-1 text-sm text-slate-500">Try removing a filter, or message us and we will find it for you.</p>
              <button onClick={clear} className="mt-4 rounded-full bg-yellow-400 px-6 py-2.5 font-bold hover:bg-yellow-300">
                Clear filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid content-start gap-4 max-md:grid-cols-2 max-md:gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid content-start gap-4 max-md:gap-2.5"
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

        {/* ---- Pagination ---- */}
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