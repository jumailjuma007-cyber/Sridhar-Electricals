import React from "react";
import Link from "next/link";
import { ArrowRight, Images, Wrench, Zap } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const CARDS = [
  {
    href: "/about",
    title: "About",
    copy: "How a job runs, from the first site visit to the final walkthrough.",
    icon: Wrench,
  },
  {
    href: "/services",
    title: "Services",
    copy: "CCTV, electrical, solar, RO and plumbing work in full detail.",
    icon: Zap,
  },
  {
    href: "/gallery",
    title: "Gallery",
    copy: "Photos and references for our work, products and services.",
    icon: Images,
  },
];

export function ExploreLinks() {
  return (
    <section className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--forest)] dark:text-[#B7D7A8]">
              Explore the workshop
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl">
              Look around, page by page.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
              The workshop, the full service list, the hardware on offer, and recent work each
              have their own page.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, index) => (
            <ScrollReveal key={card.href} delay={index * 0.06}>
              <Link
                href={card.href}
                className="glass-panel group flex h-full flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-1 hover:border-[#B7D7A8]"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--forest)] dark:text-[#B7D7A8]">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--fg-strong)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    {card.copy}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                  Open page
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
