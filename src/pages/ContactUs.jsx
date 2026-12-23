// src/pages/ContactUs.jsx
import { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Send,
  User,
  MessageSquare,
  LayoutGrid,
  ChevronDown,
  ArrowRight,
  Navigation,
  ShieldCheck,
  Headphones,
  Truck,
  Handshake,
  Smartphone,
} from "lucide-react";
import TopBar from "./Topbar";
import storeImg from "../assets/S12.png";

const PHONE_DISPLAY = "+91 86868 58788";
const PHONE_TEL = "+918686858788";
const WA_NUMBER = "918686858788";
const EMAIL = "info@svcmobiles.in";

const subjects = [
  "Buy a Mobile",
  "Sell / Exchange",
  "Mobile Repair",
  "Accessories",
  "Other",
];

const details = [
  {
    icon: MapPin,
    title: "Our Store Address",
    lines: ["Narukuru, Nellore district,", "Andhra Pradesh - 524002"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [PHONE_DISPLAY],
    btn: { label: "Call Now", href: `tel:${PHONE_TEL}` },
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Us",
    lines: [PHONE_DISPLAY],
    btn: { label: "Chat Now", href: `https://wa.me/${WA_NUMBER}`, external: true },
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [EMAIL],
    btn: { label: "Email Us", href: `mailto:${EMAIL}` },
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon – Sun: 9:00 AM – 9:00 PM"],
  },
];

const features = [
  { icon: ShieldCheck, label: ["100% Genuine", "Products"] },
  { icon: Headphones, label: ["Expert Support", "Always"] },
  { icon: Truck, label: ["Fast & Reliable", "Service"] },
  { icon: Handshake, label: ["Customer First"] },
];

// text-base on mobile stops iPhones from zooming in when typing
const inputBase =
  "w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-base text-[#0b1b4d] outline-none transition placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:text-sm";

function Field({ icon: Icon, children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Icon
        size={16}
        className="pointer-events-none absolute left-3.5 top-3.5 text-blue-800 sm:top-3"
      />
      {children}
    </div>
  );
}

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend yet: opens WhatsApp with the message pre-filled
    const text =
      `Hello SVC Mobiles,%0A` +
      `Name: ${encodeURIComponent(form.name)}%0A` +
      `Email: ${encodeURIComponent(form.email)}%0A` +
      `Phone: ${encodeURIComponent(form.phone)}%0A` +
      `Subject: ${encodeURIComponent(form.subject)}%0A` +
      `Message: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 pb-20 text-[#0b1b4d] sm:pb-0">
      <TopBar />

      {/* ===== Banner ===== */}
      <section className="bg-gradient-to-r from-[#0a2a6e] via-[#0b3b9a] to-[#0d47b8]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center px-5 py-5 text-center sm:justify-between sm:px-8 sm:py-6 sm:text-left">
          <div>
            <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
              Contact <span className="text-yellow-400">Us</span>
            </h1>
            <p className="mt-1 text-lg font-bold text-white sm:text-2xl">
              We’re here to help you!
            </p>
            <p className="mt-1 text-sm text-white/90 sm:text-base">
              Get in touch with us for any queries, support or service needs.
            </p>
            <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-yellow-400 sm:mx-0" />
          </div>
          <div className="hidden text-right md:block">
            <p className="font-serif text-3xl italic leading-tight text-white">
              Stay
              <br />
              Connected!
            </p>
            <span className="ml-auto mt-2 block h-0.5 w-28 rounded-full bg-yellow-400" />
          </div>
        </div>
      </section>

      {/* ===== Main grid ===== */}
      <section className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 sm:py-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.3fr_1fr]">
          {/* --- Contact details --- */}
          <div className="rounded-2xl bg-white p-4 shadow-md">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-8 rounded-full bg-yellow-400" />
              <h2 className="text-xl font-extrabold">Our Contact Details</h2>
            </div>
            <p className="mb-3 mt-1 text-sm text-slate-700">Reach out to us anytime!</p>

            <div className="space-y-2">
              {details.map(({ icon: Icon, title, lines, btn }) => (
                <div
                  key={title}
                  className="flex flex-wrap items-center gap-3 rounded-xl bg-blue-50/70 px-3 py-3 sm:flex-nowrap sm:py-2.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b2a7a] text-white">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1 break-words leading-tight">
                    <p className="text-sm font-extrabold">{title}</p>
                    {lines.map((l) => (
                      <p key={l} className="text-sm text-slate-700">
                        {l}
                      </p>
                    ))}
                  </div>
                  {btn && (
                    <a
                      href={btn.href}
                      target={btn.external ? "_blank" : undefined}
                      rel={btn.external ? "noreferrer" : undefined}
                      className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0b2a7a] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0d3799] sm:w-auto sm:py-2"
                    >
                      {btn.label} <ArrowRight size={13} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* --- Message form --- */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-md">
            <div className="flex items-center gap-4 bg-[#0a2260] px-5 py-4">
              <Send className="shrink-0 -rotate-12 text-yellow-400" size={30} />
              <div className="leading-tight">
                <h2 className="text-xl font-extrabold text-white">
                  Send Us a Message
                </h2>
                <p className="text-sm text-white/90">
                  We will get back to you as soon as possible.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field icon={User}>
                  <input
                    name="name"
                    value={form.name}
                    onChange={update}
                    required
                    placeholder="Your Name *"
                    className={inputBase}
                  />
                </Field>
                <Field icon={Mail}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    required
                    placeholder="Your Email *"
                    className={inputBase}
                  />
                </Field>
                <Field icon={Phone}>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    required
                    placeholder="Phone Number *"
                    className={inputBase}
                  />
                </Field>
                <Field icon={LayoutGrid}>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={update}
                    required
                    className={`${inputBase} appearance-none pr-9 ${
                      form.subject ? "" : "text-slate-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select Subject *
                    </option>
                    {subjects.map((s) => (
                      <option key={s} value={s} className="text-[#0b1b4d]">
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-3.5 text-[#0b1b4d] sm:top-3"
                  />
                </Field>
              </div>

              <Field icon={MessageSquare}>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  rows={4}
                  placeholder="Your Message *"
                  className={`${inputBase} resize-none`}
                />
              </Field>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 py-3 text-base font-extrabold text-[#0b1b4d] shadow-lg transition hover:bg-yellow-300"
              >
                <Send size={18} /> Send Message <ArrowRight size={18} />
              </button>

              {sent && (
                <p className="text-center text-sm font-semibold text-green-600">
                  Thank you! Your message is ready to send on WhatsApp.
                </p>
              )}
            </form>
          </div>

          {/* --- Store image + map --- */}
          <div className="flex flex-col gap-4">
            <img
              src={storeImg}
              alt="SVC Mobiles store"
              className="h-[200px] w-full rounded-2xl object-cover shadow-md sm:h-[260px] lg:h-[58%]"
            />
            <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-2xl shadow-md lg:min-h-[170px]">
              <iframe
                title="SVC Mobiles location"
                src="https://www.google.com/maps?q=Narukuru,Nellore,Andhra+Pradesh+524002&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Narukuru,Nellore,Andhra+Pradesh+524002"
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-3 bottom-3 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0b1b4d] shadow-lg transition hover:bg-yellow-50 sm:left-auto sm:py-2"
              >
                <Navigation size={14} className="text-blue-700" />
                Get Directions <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Bottom strip ===== */}
      <section className="mx-auto max-w-[1400px] px-4 pb-8 sm:px-6">
        <div className="flex flex-col overflow-hidden rounded-2xl lg:flex-row">
          <div className="grid flex-1 grid-cols-2 gap-y-5 bg-gradient-to-r from-[#0a2260] to-[#0b3b9a] px-3 py-5 sm:grid-cols-4 sm:divide-x sm:divide-white/25 sm:px-6">
            {features.map(({ icon: Icon, label }) => (
              <div
                key={label.join("")}
                className="flex flex-col items-center gap-2 px-2 text-center sm:px-4 md:flex-row md:gap-3 md:text-left"
              >
                <Icon className="shrink-0 text-white" size={34} />
                <p className="text-sm font-bold leading-tight text-white">
                  {label.map((l, i) => (
                    <span key={l}>
                      {l}
                      {i < label.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2 bg-yellow-400 px-5 py-5 text-center sm:flex-row sm:justify-center sm:gap-4 sm:px-8 sm:text-left lg:w-[34%] lg:justify-start lg:pl-14">
            <Smartphone className="shrink-0 text-[#0b1b4d]" size={44} strokeWidth={1.6} />
            <div className="leading-tight">
              <p className="text-xl font-extrabold">Visit Our Store Today!</p>
              <p className="text-xs font-medium">
                Experience the best mobile service in Nellore
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Floating buttons (remove if already provided elsewhere) ===== */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6 sm:gap-4">
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b2a7a] text-white shadow-lg sm:h-14 sm:w-14"
          aria-label="Call"
        >
          <Phone size={22} />
        </a>
        <a
          href={`https://wa.me/${WA_NUMBER}`}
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