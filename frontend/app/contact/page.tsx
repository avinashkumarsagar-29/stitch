"use client";

import Link from "next/link";
import { Phone, MapPin, Mail, Clock, Copy, ArrowRight } from "lucide-react";
import { showToast } from "../components/Toast";

const CONTACT_DETAILS = {
  phoneDisplay: "+91 6207591273",
  phoneHref: "tel:+916207591273",
  email: "justgrid@gmail.com",
  emailHref: "mailto:justgrid@gmail.com",
  addressLines: [
    "Sector 79, Near Cp Mall, Sas Nagar Mohali",
    "Chandigarh 140308, India",
  ],
  hours: [
    { label: "Monday – Saturday", value: "9:00 AM – 8:00 PM" },
    { label: "Sunday", value: "10:00 AM – 5:00 PM" },
  ],
};

export default function ContactPage() {
  async function handleCopy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`, "success");
    } catch {
      showToast(`Unable to copy ${label.toLowerCase()}`, "error");
    }
  }

  const fullAddress = CONTACT_DETAILS.addressLines.join(", ");

  return (
    <main className="p-4 md:p-8 lg:p-10 space-y-10 bg-gray-50/50 min-h-screen font-sans">
      {/* Intro Hero Card */}
      <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 md:p-10 shadow-sm animate-fade-in">
        <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#c322f4] via-[#d779f4] to-[#d2a22e]" />

        <div className="max-w-3xl space-y-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c322f4] animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#c322f4]">
              Contact Us
            </span>
          </div>

          <h1 className="font-serif text-[30px] font-extrabold uppercase leading-[1.2] tracking-wide text-gray-900 sm:text-[38px] lg:text-[44px]">
            We&apos;re here to help with every{" "}
            <span className="bg-gradient-to-r from-[#c322f4] to-[#d2a22e] bg-clip-text text-transparent">
              stitch and fitting.
            </span>
          </h1>

          <p className="max-w-[580px] pl-4 border-l-2 border-[#c322f4] text-xs leading-relaxed text-gray-500">
            Have questions about custom tailoring, pickup &amp; drop-off scheduling, alterations, or partnering with Stitch? Reach us directly by phone or visit our studio address below.
          </p>
        </div>
      </div>

      {/* Primary Contact Number & Address Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Contact Number Card */}
        <section className="rounded-2xl border border-gray-200/80 bg-white p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-[#c322f4] border border-purple-100 shadow-sm">
                <Phone className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#c322f4]/10 text-[#c322f4] border border-[#c322f4]/20 uppercase tracking-widest">
                Contact Number
              </span>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-extrabold text-gray-950">
                Call Our Support Team
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Speak directly with our customer care and booking coordinators for fast assistance.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Primary Helpline
                  </p>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="mt-0.5 block text-base font-extrabold text-gray-900 hover:text-[#c322f4] transition-colors"
                  >
                    {CONTACT_DETAILS.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_DETAILS.phoneDisplay, "Contact number")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-[11px] font-bold text-gray-700 hover:border-[#c322f4]/40 hover:text-[#c322f4] transition-colors cursor-pointer"
                  aria-label="Copy primary contact number"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          </div>

          <a
            href={CONTACT_DETAILS.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d779f4] to-[#c322f4] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#c322f4]/15 hover:shadow-xl hover:shadow-[#c322f4]/30 hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Call {CONTACT_DETAILS.phoneDisplay}</span>
          </a>
        </section>

        {/* Address Card */}
        <section className="rounded-2xl border border-gray-200/80 bg-white p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-[#d2a22e] border border-amber-100 shadow-sm">
                <MapPin className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#d2a22e]/10 text-[#d2a22e] border border-[#d2a22e]/20 uppercase tracking-widest">
                Studio Address
              </span>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-extrabold text-gray-950">
                Visit Stitch Head Office
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Drop by for in-person fabric consultations, bespoke fittings, or partner onboarding.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-5 space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Address
              </p>
              <address className="not-italic space-y-1 text-sm font-semibold text-gray-900 leading-relaxed">
                {CONTACT_DETAILS.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(fullAddress, "Address")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-xs font-bold text-gray-900 shadow-sm hover:border-[#d2a22e]/50 hover:bg-amber-50/30 transition-all cursor-pointer"
          >
            <Copy className="w-4 h-4 text-[#d2a22e]" />
            <span>Copy Studio Address</span>
          </button>
        </section>
      </div>

      {/* Email & Support Hours */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 md:p-8 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-gray-50/30 p-5 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#c322f4] border border-purple-100">
              <Mail className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Email Support
              </p>
              <a
                href={CONTACT_DETAILS.emailHref}
                className="block text-sm font-bold text-gray-900 hover:text-[#c322f4] transition-colors"
              >
                {CONTACT_DETAILS.email}
              </a>
              <p className="text-[11px] text-gray-500">
                For order updates, corporate orders, and general questions.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/30 p-5 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#d2a22e] border border-amber-100">
              <Clock className="w-5 h-5" />
            </span>
            <div className="space-y-1.5 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Support Hours
              </p>
              <div className="space-y-1">
                {CONTACT_DETAILS.hours.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-semibold text-gray-700">{item.label}</span>
                    <span className="font-bold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-extrabold text-gray-950">
            Looking to book a pickup or check an existing order?
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Explore our tailoring services or learn more about the Stitch team.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#d779f4] to-[#c322f4] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:scale-[1.02] transition-all"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-900 hover:bg-gray-50 transition-all"
          >
            <span>About Stitch</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
