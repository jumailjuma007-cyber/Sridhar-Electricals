"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, SlidersHorizontal, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { BEFORE_AFTER_CASES, BeforeAfterCategory } from "@/data/beforeAfter";
import { ScrollReveal } from "./ScrollReveal";

const GALLERY_FILTERS = [
  "All",
  "CCTV Installation",
  "Electrical Work",
  "Solar & RO Systems",
  "Plumbing Works",
  "Before & After",
] as const;

function CapabilityVisual({ item }: { item: GalleryItem }) {
  if (item.imageSrc) {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt || item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const { visualType: type } = item;
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
      {type === "perimeter-cctv" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="25" width="18" height="90" rx="4" fill="#183D2B" />
          <path d="M38 55 H105" stroke="#8FC07A" strokeWidth="6" strokeLinecap="round" />
          <rect x="100" y="38" width="76" height="34" rx="8" fill="#10291D" />
          <circle cx="176" cy="55" r="11" fill="#B7D7A8" />
          <path d="M185 52 L245 26 V88 L185 58 Z" fill="#B7D7A8" opacity="0.28" />
        </svg>
      )}
      {type === "db-dressing" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="55" y="16" width="150" height="108" rx="10" fill="#10291D" />
          <rect x="70" y="30" width="120" height="22" rx="4" fill="#183D2B" />
          {[78, 100, 122, 144, 166].map((x) => (
            <rect key={x} x={x} y="62" width="14" height="38" rx="3" fill="#B7D7A8" />
          ))}
          <path d="M85 30 V16 M130 30 V16 M175 30 V16" stroke="#8FC07A" strokeWidth="3" />
        </svg>
      )}
      {type === "retail-dome" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <line x1="20" y1="26" x2="240" y2="26" stroke="#183D2B" strokeWidth="4" />
          <path d="M90 26 H170 C170 68 90 68 90 26 Z" fill="#10291D" />
          <circle cx="130" cy="44" r="10" fill="#B7D7A8" />
          <path d="M130 52 L55 125 H205 Z" fill="#B7D7A8" opacity="0.24" />
        </svg>
      )}
      {type === "rack-wiring" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="60" y="18" width="140" height="104" rx="8" fill="#10291D" />
          <rect x="74" y="32" width="112" height="20" rx="4" fill="#183D2B" />
          <rect x="74" y="60" width="112" height="20" rx="4" fill="#B7D7A8" />
          <rect x="74" y="88" width="112" height="20" rx="4" fill="#183D2B" />
          <circle cx="88" cy="42" r="3" fill="#B7D7A8" />
          <circle cx="98" cy="42" r="3" fill="#8FC07A" />
        </svg>
      )}
      {type === "conduit-run" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <path
            d="M30 110 H120 V45 H225"
            fill="none"
            stroke="#183D2B"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="108" y="33" width="24" height="24" rx="4" fill="#B7D7A8" />
          <rect x="212" y="33" width="24" height="24" rx="4" fill="#10291D" />
        </svg>
      )}
      {type === "night-ir" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="16" width="220" height="108" rx="12" fill="#10291D" />
          <circle cx="72" cy="70" r="22" fill="#183D2B" stroke="#B7D7A8" strokeWidth="3" />
          <circle cx="72" cy="70" r="8" fill="#B7D7A8" />
          <path d="M95 62 L220 26 V114 L95 78 Z" fill="#B7D7A8" opacity="0.22" />
        </svg>
      )}
      {type === "solar-array" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <circle cx="210" cy="34" r="14" fill="#8FC07A" opacity="0.85" />
          <polygon points="45,105 90,42 205,42 160,105" fill="#10291D" stroke="#B7D7A8" strokeWidth="3" />
          <line x1="70" y1="73" x2="182" y2="73" stroke="#B7D7A8" strokeWidth="2" />
          <line x1="125" y1="42" x2="103" y2="105" stroke="#B7D7A8" strokeWidth="2" />
          <line x1="165" y1="42" x2="143" y2="105" stroke="#B7D7A8" strokeWidth="2" />
        </svg>
      )}
      {type === "ro-purifier" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="85" y="18" width="90" height="104" rx="14" fill="#10291D" />
          <rect x="98" y="32" width="64" height="36" rx="8" fill="#183D2B" />
          <circle cx="130" cy="50" r="10" fill="#B7D7A8" />
          <rect x="116" y="84" width="28" height="12" rx="4" fill="#8FC07A" />
          <path d="M130 100 C123 110, 125 117, 130 117 C135 117, 137 110, 130 100 Z" fill="#B7D7A8" />
        </svg>
      )}
      {type === "plumbing-piping" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="35" y="24" width="54" height="62" rx="8" fill="#183D2B" />
          <path
            d="M89 68 H165 V105 H225"
            fill="none"
            stroke="#10291D"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="165" cy="68" r="10" fill="#B7D7A8" />
          <rect x="205" y="93" width="24" height="24" rx="5" fill="#8FC07A" />
        </svg>
      )}
      {type === "inverter-ups" && (
        <svg viewBox="0 0 260 140" className="h-full w-full" aria-hidden="true">
          <rect x="45" y="34" width="80" height="72" rx="10" fill="#10291D" />
          <rect x="140" y="26" width="75" height="80" rx="10" fill="#183D2B" />
          <path d="M88 52 L76 72 H88 L82 90 L98 68 H86 Z" fill="#B7D7A8" />
          <rect x="156" y="42" width="43" height="14" rx="3" fill="#B7D7A8" />
          <line x1="125" y1="70" x2="140" y2="70" stroke="#8FC07A" strokeWidth="5" />
        </svg>
      )}
    </div>
  );
}

export function GallerySection() {
  const [filter, setFilter] = useState<string>("All");
  const [baCategory, setBaCategory] = useState<BeforeAfterCategory>("Solar Systems");
  const [sliderPos, setSliderPos] = useState(50);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const activeBaCase =
    BEFORE_AFTER_CASES.find((c) => c.category === baCategory) ?? BEFORE_AFTER_CASES[0];

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <section id="gallery" className="pistachio-gradient border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Our Work &amp; Installation Previews
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              Interactive previews of our CCTV routing, electrical panels, solar arrays, RO
              purifiers, and plumbing installations. Verified site photos can be swapped in directly.
            </p>
          </ScrollReveal>
        </div>

        {/* Before & After Showcase: Solar Systems, RO Systems & Plumbing Works */}
        <div className="glass-panel mt-10 rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <ScrollReveal>
              <h3 className="font-display text-xl font-bold text-[var(--fg-strong)] sm:text-2xl">
                Before &amp; After: Solar, RO Systems &amp; Plumbing Works
              </h3>
            </ScrollReveal>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Before and After Categories">
              {(["Solar Systems", "RO Systems", "Plumbing Works"] as BeforeAfterCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={baCategory === cat}
                    onClick={() => setBaCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      baCategory === cat
                        ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            <strong className="font-semibold text-[var(--fg-strong)]">{activeBaCase.title}:</strong>{" "}
            {activeBaCase.caption}
          </p>

          {/* Interactive Comparison Slider */}
          <div className="relative mt-5 h-64 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#10291D] sm:h-80">
            <div className="absolute inset-0">
              <Image
                src={activeBaCase.afterImg}
                alt={activeBaCase.afterAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1100px"
                className="object-cover"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-[#10291D]/85 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#B7D7A8] backdrop-blur-sm">
                AFTER
              </span>
            </div>

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src={activeBaCase.beforeImg}
                alt={activeBaCase.beforeAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1100px"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 font-mono-tech text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                BEFORE
              </span>
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#B7D7A8]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#10291D] bg-[#B7D7A8] text-[#10291D] shadow-md">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label={`Before and after comparison slider for ${activeBaCase.category}`}
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          {/* Side-by-Side Before & After Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="relative h-48 w-full overflow-hidden rounded-xl">
                <Image
                  src={activeBaCase.beforeImg}
                  alt={activeBaCase.beforeAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-lg bg-black/75 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-amber-300">
                  BEFORE
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                Source: {activeBaCase.beforeCredit}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="relative h-48 w-full overflow-hidden rounded-xl">
                <Image
                  src={activeBaCase.afterImg}
                  alt={activeBaCase.afterAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-lg bg-[#183D2B]/90 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#B7D7A8]">
                  AFTER
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                Source: {activeBaCase.afterCredit}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                filter === cat
                  ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-4 transition hover:-translate-y-1"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative w-full text-left"
                >
                  <CapabilityVisual item={item} />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[var(--surface-glass)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fg-strong)] opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                    <Eye className="h-3 w-3" />
                    Preview
                  </span>
                </button>

                <span className="mt-4 inline-block w-fit rounded-full bg-[var(--bg-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--fg-strong)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--fg-strong)]"
                >
                  View Preview
                </button>
                <a
                  href={item.linkHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--forest)] transition hover:underline dark:text-[#B7D7A8]"
                >
                  {item.linkLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl bg-[var(--surface)] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 rounded-xl border border-[var(--border)] p-2 text-[var(--muted)] hover:text-[var(--fg-strong)]"
              >
                <X className="h-4 w-4" />
              </button>

              <CapabilityVisual item={lightboxItem} />
              <span className="mt-4 inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                {lightboxItem.category}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--fg-strong)]">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{lightboxItem.description}</p>
              <p className="mt-4 rounded-xl bg-[var(--bg-soft)] px-3.5 py-2 text-xs text-[var(--muted)]">
                {lightboxItem.scopeNote}
              </p>
              <div className="mt-5 flex justify-end">
                <a
                  href={lightboxItem.linkHref}
                  onClick={() => setLightboxItem(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                >
                  {lightboxItem.linkLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
