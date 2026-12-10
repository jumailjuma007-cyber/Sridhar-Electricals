"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpCircle,
  Camera,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Droplets,
  Pipette,
  Settings,
  ShieldAlert,
  Sun,
  Wrench,
  X,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/services";
import { ScrollReveal } from "./ScrollReveal";

const ICON_MAP = {
  camera: Camera,
  wrench: Wrench,
  "shield-alert": ShieldAlert,
  "arrow-up-circle": ArrowUpCircle,
  zap: Zap,
  settings: Settings,
  activity: Activity,
  cpu: Cpu,
  sun: Sun,
  droplets: Droplets,
  pipette: Pipette,
};

const SERVICE_CATEGORIES = [
  "All",
  "CCTV & Security",
  "Electrical",
  "Solar Power",
  "RO & Plumbing",
] as const;

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const visibleServices = SERVICES.filter(
    (s) => activeCategory === "All" || s.category === activeCategory
  );

  return (
    <section id="services" className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Complete Electrical &amp; CCTV Solutions
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Complete Electrical, CCTV Surveillance, Solar Power, RO Water Purifier, and Plumbing
              services — executed cleanly and tested before handover.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeCategory === cat
                  ? "bg-[var(--forest)] text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg-soft)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((svc, idx) => {
            const Icon = ICON_MAP[svc.iconName];
            return (
              <motion.article
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                className="glass-panel group flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-xl"
              >
                <div>
                  <div className="relative -mx-6 -mt-6 mb-5 h-44 overflow-hidden">
                    <Image
                      src={svc.imageSrc}
                      alt={svc.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-soft)] text-[var(--forest)] transition-transform group-hover:scale-105 dark:text-[#B7D7A8]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]">
                      {svc.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[var(--fg-strong)]">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                    {svc.shortDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-strong)] transition hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
                  >
                    Learn More
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(svc.title)}`}
                    className="rounded-xl bg-[var(--bg-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--forest)] transition hover:bg-[var(--forest)] hover:text-white dark:text-[#B7D7A8] dark:hover:bg-[#B7D7A8] dark:hover:text-[#10291D]"
                  >
                    Get Enquiry
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Learn More Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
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
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 rounded-xl border border-[var(--border)] p-2 text-[var(--muted)] hover:text-[var(--fg-strong)]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                {selectedService.category}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--fg-strong)]">
                {selectedService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {selectedService.shortDesc}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5">
                {selectedService.details.map((d) => (
                  <div key={d} className="flex items-start gap-2.5 text-sm text-[var(--fg)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-[var(--bg-soft)] p-4 text-xs text-[var(--fg)]">
                <strong className="font-semibold text-[var(--fg-strong)]">Standard Handover:</strong>{" "}
                {selectedService.deliverables}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <Link
                  href={`/services/${selectedService.id}`}
                  onClick={() => setSelectedService(null)}
                  className="mr-auto inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-strong)] transition hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
                >
                  Full service page
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)]"
                >
                  Close
                </button>
                <Link
                  href={`/contact?subject=${encodeURIComponent(selectedService.title)}`}
                  onClick={() => setSelectedService(null)}
                  className="rounded-xl bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                >
                  Enquire Now
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
