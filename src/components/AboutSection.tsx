"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  ClipboardCheck,
  PhoneCall,
  Wrench,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

const PROMISES = [
  "A site assessment before anything is quoted",
  "Neat cable routing and labelled circuits",
  "Working cameras and tested points at handover",
  "A direct number for support after installation",
];

const STEPS = [
  {
    step: "01",
    title: "Assess",
    text: "We look at the property, entry points, power and existing wiring before recommending anything.",
  },
  {
    step: "02",
    title: "Install",
    text: "Cameras and electrical work are fitted cleanly, clearly labelled and tested on site.",
  },
  {
    step: "03",
    title: "Support",
    text: "You get a walkthrough of playback and app viewing, plus a number to call when something changes.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--border)] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(183,215,168,0.22),transparent_55%)] dark:bg-[radial-gradient(circle_at_15%_20%,rgba(183,215,168,0.1),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual collage */}
          <div className="relative">
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--bg-soft)] shadow-[var(--shadow-soft)]">
              <Image
                src="/images/gallery/panel-wiring.jpg"
                alt="Illustrative close-up of an organised electrical distribution board"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10291D]/55 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#10291D]/55 px-3 py-1.5 text-[11px] font-semibold text-[#E8F2E3] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B7D7A8]" />
                Electrical &amp; CCTV workshop
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-panel absolute -bottom-6 right-3 w-56 rounded-2xl p-4 sm:right-6 sm:w-64"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--forest)] text-[#B7D7A8] dark:bg-[#B7D7A8] dark:text-[#10291D]">
                  <ClipboardCheck className="h-4 w-4" />
                </span>
                <p className="text-sm font-bold text-[var(--fg-strong)]">
                  Starting with a survey
                </p>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                Placement and load are checked on site before a quotation is written.
              </p>
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[var(--pistachio)]/40 blur-2xl"
            />
          </div>

          {/* Copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--forest)] dark:text-[#B7D7A8]">
              <Wrench className="h-3.5 w-3.5" />
              About the workshop
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[var(--fg-strong)]">
              Electrical work and security systems,
              <span className="block bg-gradient-to-r from-[#183D2B] via-[#3A7550] to-[#6FA85B] bg-clip-text text-transparent dark:from-[#B7D7A8] dark:via-[#E8F2E3] dark:to-[#8FC07A]">
                handled properly.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Sridhar Electrical Professional Work Shop installs, maintains and repairs CCTV
              systems and electrical installations for homes, shops, offices and small
              industrial sites. The work is practical, tidy and explained in plain language.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              You deal directly with the workshop — from the first site visit to the final
              walkthrough — so nothing gets lost between a salesperson and the person doing the
              work.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PROMISES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] font-medium text-[var(--fg)]"
                >
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#183D2B]/20 transition hover:bg-[var(--dark-green)] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
              >
                Get Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--fg-strong)] transition hover:border-[#B7D7A8] hover:bg-[var(--bg-soft)]"
              >
                <PhoneCall className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Three-step process */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#6FA85B] dark:text-[#B7D7A8]">
                  {item.step}
                </span>
                <span className="h-px flex-1 translate-x-3 bg-[var(--border)]" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[var(--fg-strong)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-[11px] text-[var(--muted)]">
          Imagery on this site is illustrative until verified project photographs are supplied.
        </p>
      </div>
    </section>
  );
}
