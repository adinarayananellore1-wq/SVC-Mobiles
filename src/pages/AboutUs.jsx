// src/pages/AboutUs.jsx
import { Link } from "react-router-dom";
import {
  Home as HomeIcon,
  ChevronRight,
  ArrowRight,
  Users,
  ShieldCheck,
  Wrench,
  Trophy,
  Tag,
  Headphones,
  Settings,
  Phone,
  MessageCircle,
} from "lucide-react";
import TopBar from "./Topbar";
import storeImg from "../assets/S12.png";
import personImg from "../assets/p12.png";

const stats = [
  { icon: Users, value: "10K+", label: "Happy Customers" },
  { icon: ShieldCheck, value: "100%", label: "Genuine Products" },
  { icon: Wrench, value: "Expert", label: "Service Support" },
  { icon: Trophy, value: "5+", label: "Years of Excellence" },
];

const reasons = [
  { icon: ShieldCheck, label: ["Trusted", "Brand"] },
  { icon: Tag, label: ["Best", "Prices"] },
  { icon: Headphones, label: ["Expert", "Support"] },
  { icon: Settings, label: ["Quality", "Service"] },
];

// Full width button on mobile, normal size on bigger screens
const buttonClass =
  "mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-[#0b1b4d] shadow transition hover:bg-yellow-300 sm:inline-flex sm:w-auto sm:py-2.5";

function SectionTag({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-[3px] w-8 rounded-full bg-yellow-400" />
      <span className="text-sm font-bold text-[#0b1b4d]">{children}</span>
    </div>
  );
}

export default function AboutUs() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#0b1b4d] sm:pb-0">
      <TopBar />

      {/* ===== Banner ===== */}
      <section className="bg-gradient-to-r from-[#0a2a6e] via-[#0b3b9a] to-[#0d47b8]">
        <div className="mx-auto max-w-[1400px] px-5 py-5 text-center sm:px-8 sm:py-6 sm:text-left lg:py-7">
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
            About <span className="text-yellow-400">Us</span>
          </h1>
          <p className="mt-1 text-base font-bold text-white sm:text-xl">
            Your Trusted Mobile Partner
          </p>
          <nav className="mt-3 flex items-center justify-center gap-2 text-sm text-white sm:justify-start">
            <Link to="/" className="flex items-center gap-1.5 hover:text-yellow-300">
              <HomeIcon size={16} /> Home
            </Link>
            <ChevronRight size={14} />
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* ===== Story / Image / Experience ===== */}
      <section className="mx-auto max-w-[1400px] px-5 py-6 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.95fr_1.1fr]">
          {/* Our Story */}
          <div>
            <SectionTag>Our Story</SectionTag>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl lg:whitespace-nowrap">
              Welcome to <span className="text-blue-700">SVC Mobiles</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              At SVC Mobiles, we believe in more than just selling phones — we
              believe in connecting people with the latest technology. With a
              passion for innovation and a commitment to customer satisfaction,
              we have been serving our customers in Narukuru, Nellore district
              and beyond with trust and excellence.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              From the latest smartphones to premium accessories and reliable
              service, SVC Mobiles is your one-stop destination for all mobile
              needs.
            </p>
            <Link to="/services" className={buttonClass}>
              Our Services <ArrowRight size={16} />
            </Link>
          </div>

          {/* Store image */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -right-2 -top-2 h-full w-full rounded-3xl bg-yellow-400" />
            <img
              src={storeImg}
              alt="SVC Mobiles store"
              className="relative h-[220px] w-full rounded-2xl object-cover shadow-xl sm:h-[280px]"
            />
          </div>

          {/* Our Experience */}
          <div className="lg:border-l lg:border-slate-200 lg:pl-8">
            <SectionTag>Our Experience</SectionTag>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl lg:whitespace-nowrap">
              Years of <span className="text-blue-700">Trust &amp; Service</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              With years of experience in the mobile industry, we take pride in
              delivering the best products, genuine service and customer-first
              support.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1 rounded-lg bg-blue-50 px-2 py-4 text-center sm:flex-row sm:gap-3 sm:px-3 sm:py-3 sm:text-left"
                >
                  <Icon className="shrink-0 text-blue-700" size={30} />
                  <div className="leading-tight">
                    <div className="text-lg font-extrabold">{value}</div>
                    <div className="text-xs text-slate-600">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Why Choose ===== */}
      <section className="mx-auto max-w-[1400px] px-3 pb-6 pt-4 sm:px-5 sm:pt-10 lg:pt-12">
        <div className="relative rounded-3xl bg-blue-50 px-4 py-6 sm:px-8">
          {/* Blob background (desktop only) */}
          <div className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-3xl lg:block">
            <div className="absolute -bottom-24 right-6 h-[300px] w-[420px] rounded-full bg-blue-300/60" />
          </div>

          <div className="relative grid items-center gap-6 lg:grid-cols-[1.1fr_1.5fr_1fr]">
            <div>
              <SectionTag>Why Choose SVC Mobiles?</SectionTag>
              <h2 className="mt-2 text-xl font-extrabold sm:text-2xl lg:whitespace-nowrap">
                Your Satisfaction, Our Priority
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                We are committed to provide the best mobile experience with
                quality products, affordable prices and expert service.
              </p>
              <Link to="/contact" className={buttonClass}>
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-slate-300">
              {reasons.map(({ icon: Icon, label }) => (
                <div
                  key={label.join("")}
                  className="flex flex-col items-center rounded-xl bg-white px-3 py-4 text-center shadow-sm sm:rounded-none sm:bg-transparent sm:py-0 sm:shadow-none"
                >
                  <Icon className="text-blue-800" size={36} />
                  <p className="mt-2 text-sm font-bold leading-tight">
                    {label[0]}
                    <br />
                    {label[1]}
                  </p>
                </div>
              ))}
            </div>

            {/* Spacer so the person image has room on desktop */}
            <div className="hidden lg:block" />
          </div>

          {/* Person image: centered at bottom on mobile, on the right on desktop */}
          <img
            src={personImg}
            alt="SVC Mobiles team member"
            className="pointer-events-none relative mx-auto -mb-6 mt-5 h-[220px] w-auto max-w-full lg:absolute lg:bottom-0 lg:right-4 lg:m-0 lg:h-[250px] lg:max-w-none xl:right-16"
          />
        </div>
      </section>

      {/* ===== Floating buttons (remove if already provided elsewhere) ===== */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6 sm:gap-4">
        <a
          href="tel:+919876543210"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b2a7a] text-white shadow-lg sm:h-14 sm:w-14"
          aria-label="Call"
        >
          <Phone size={22} />
        </a>
        <a
          href="https://wa.me/918686858788"
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg sm:h-14 sm:w-14"
          aria-label="WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </div>
  );
}