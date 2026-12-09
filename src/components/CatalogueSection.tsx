"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MessageCircle, X, Info } from "lucide-react";
import { PRODUCTS, ProductItem } from "@/data/products";
import { buildWhatsAppUrl } from "@/data/business";
import { ScrollReveal } from "./ScrollReveal";

const CATEGORIES = [
  "All",
  "CCTV Cameras",
  "Recorders & Storage",
  "Electrical & Power",
  "Solar & RO Systems",
  "Accessories",
] as const;

export function CatalogueSection({
  onEnquireProduct,
}: {
  onEnquireProduct: (productName: string) => void;
}) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <section id="products" className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Surveillance &amp; Electrical Hardware
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              Sample product entries shown below for enquiry reference. Exact brand models,
              specifications, and pricing are confirmed based on your site survey.
            </p>
          </ScrollReveal>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cameras, NVR, MCB..."
              aria-label="Search product catalogue"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel mt-10 rounded-3xl p-10 text-center text-sm text-[var(--muted)]">
            No matching products found. Try clearing your search or selecting &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                      {item.category}
                    </span>
                    {item.isSample && (
                      <span className="text-[11px] font-mono-tech text-[var(--muted)]">
                        Sample Spec
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--fg-strong)]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.summary}</p>

                  <dl className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4 text-xs">
                    {item.sampleSpecs.slice(0, 3).map((s) => (
                      <div key={s.label} className="flex justify-between gap-3">
                        <dt className="text-[var(--muted)]">{s.label}</dt>
                        <dd className="text-right font-medium text-[var(--fg-strong)]">
                          {s.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--fg-strong)] transition hover:bg-[var(--bg-soft)]"
                  >
                    Specifications
                  </button>
                  <a
                    href="#contact"
                    onClick={() => onEnquireProduct(`Product Enquiry: ${item.name}`)}
                    className="flex-1 rounded-xl bg-[var(--forest)] px-3.5 py-2 text-center text-xs font-semibold text-white transition hover:bg-[var(--dark-green)] dark:bg-[#B7D7A8] dark:text-[#10291D]"
                  >
                    Enquire Now
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Sridhar Electrical, please share availability and pricing for: ${item.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${item.name}`}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--forest)] transition hover:bg-[var(--bg-soft)] dark:text-[#B7D7A8]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-3xl bg-[var(--surface)] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product modal"
                className="absolute right-4 top-4 rounded-xl border border-[var(--border)] p-2 text-[var(--muted)] hover:text-[var(--fg-strong)]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                {selectedProduct.category}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--fg-strong)]">
                {selectedProduct.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{selectedProduct.summary}</p>

              <dl className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm">
                {selectedProduct.sampleSpecs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">{s.label}</dt>
                    <dd className="text-right font-semibold text-[var(--fg-strong)]">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-start gap-2 rounded-2xl bg-[var(--bg-soft)] p-3.5 text-xs text-[var(--muted)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--forest)] dark:text-[#B7D7A8]" />
                <span>{selectedProduct.pricingNote}</span>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Sridhar Electrical, I would like a quote for ${selectedProduct.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)]"
                >
                  <MessageCircle className="h-4 w-4 text-[#6FA85B]" />
                  WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={() => {
                    onEnquireProduct(`Product Enquiry: ${selectedProduct.name}`);
                    setSelectedProduct(null);
                  }}
                  className="rounded-xl bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                >
                  Request Quote
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
