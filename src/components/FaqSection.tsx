import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { Faq } from "@/data/faqs";

interface FaqSectionProps {
  faqs: Faq[];
  title?: string;
  subtitle?: string;
  id?: string;
}

export function FaqSection({
  faqs,
  title = "Questions we hear before the survey",
  subtitle = "Straight answers to the things customers usually ask before booking a site visit.",
  id = "faq",
}: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section id={id} className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--forest)] dark:text-[#B7D7A8]">
              <HelpCircle className="h-3.5 w-3.5" />
              FAQ
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border)] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
              {faqs.map((faq) => (
                <details key={faq.q} className="group px-5 py-4 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-base font-semibold text-[var(--fg-strong)] marker:content-none">
                    {faq.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-[var(--muted)]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
