import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, PhoneCall } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

export function CtaSection() {
  return (
    <section className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--forest)] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8FC07A]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#B7D7A8]/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#B7D7A8]">
                Free site survey
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Tell us what needs fixing, wiring or watching.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E8F2E3]/80 sm:text-base">
                Electrical, CCTV, solar, RO or plumbing — share your location and requirement and
                we will arrange a site assessment before quoting.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#B7D7A8] px-6 py-3.5 text-sm font-semibold text-[#10291D] transition hover:bg-[#E8F2E3]"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Sridhar Electrical, I would like to arrange a site survey."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-[#E8F2E3] transition hover:text-white"
              >
                <PhoneCall className="h-4 w-4 text-[#B7D7A8]" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
