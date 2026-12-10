import React from "react";
import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function CtaBand() {
  return (
    <section className="border-t border-[var(--border)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#183D2B_0%,#10291D_58%,#1C4A34_100%)] p-6 sm:p-10 lg:p-12">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <span className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#B7D7A8]/20 blur-3xl" />
            <span className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-[#8FC07A]/15 blur-3xl" />
          </div>

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8F2E3]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B7D7A8]" />
                Free site survey
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                Tell us about the site. We&apos;ll take it from there.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E8F2E3]/75">
                Placement and load are checked before anything is quoted — call, message, or send
                your requirement and we&apos;ll arrange a visit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-2xl bg-[#B7D7A8] px-5 py-3 text-sm font-semibold text-[#10291D] transition hover:bg-[#E8F2E3]"
              >
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/10"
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
