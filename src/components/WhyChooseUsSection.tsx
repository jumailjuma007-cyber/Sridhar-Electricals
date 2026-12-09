"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Headphones,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const PILLARS = [
  {
    icon: Wrench,
    title: "Professional Workmanship",
    desc: "Clean conduit routing, proper cable termination, and labelled distribution boards for long-term maintainability.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Products",
    desc: "Carefully matched cameras, recorders, cables, and electrical switchgear suited to your site environment.",
  },
  {
    icon: Award,
    title: "Reliable Service",
    desc: "Thorough post-installation testing — including night-vision angle checks and breaker safety verification.",
  },
  {
    icon: Users,
    title: "Customer-Focused Support",
    desc: "Clear itemised recommendations without unnecessary upselling, tailored to homes, shops, and commercial sites.",
  },
  {
    icon: Sparkles,
    title: "Installation Assistance",
    desc: "Complete walkthrough of mobile viewing, playback export, and safe circuit operation at handover.",
  },
  {
    icon: Headphones,
    title: "Dedicated Enquiry Support",
    desc: "Direct phone and WhatsApp assistance for new installations, upgrades, maintenance, and fault tracing.",
  },
];

const BITRATES_KBPS: Record<string, number> = {
  "2": 2048,
  "4": 4096,
  "5": 5120,
  "8": 8192,
};

const DISK_SIZES = [1, 2, 4, 6, 8, 10, 12, 16, 20];

export function WhyChooseUsSection() {
  const [cameras, setCameras] = useState(8);
  const [resolution, setResolution] = useState("4");
  const [codecFactor, setCodecFactor] = useState(0.5);
  const [modeFactor, setModeFactor] = useState(1);
  const [days, setDays] = useState(30);

  const calc = useMemo(() => {
    const safeCams = Math.max(1, Math.min(128, cameras || 1));
    const perCamPerDayGb = BITRATES_KBPS[resolution] * codecFactor * 0.0108 * modeFactor;
    const allPerDayGb = perCamPerDayGb * safeCams;
    const totalTb = (allPerDayGb * days * 1.1) / 1000;
    const recSize = DISK_SIZES.find((s) => s >= totalTb);
    const recommendedLabel = recSize
      ? `${recSize} TB`
      : `${Math.ceil(totalTb / 20)} × 20 TB`;
    const capacity = recSize ?? Math.ceil(totalTb / 20) * 20;
    const meterPct = Math.min(100, (totalTb / capacity) * 100);

    return {
      perCamPerDayGb,
      allPerDayGb,
      totalTb,
      recommendedLabel,
      meterPct,
    };
  }, [cameras, resolution, codecFactor, modeFactor, days]);

  return (
    <section id="why-us" className="pistachio-gradient border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Built on Craftsmanship &amp; Honest Advice
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Every property has different blind spots and power loads. We focus on doing the
              fundamentals right — neat wiring, reliable hardware, and responsive after-sales support.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="glass-panel rounded-3xl p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--forest)] text-[#B7D7A8] dark:bg-[#B7D7A8] dark:text-[#10291D]">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[var(--fg-strong)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive CCTV Storage Calculator */}
        <div className="glass-panel mt-14 rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <ScrollReveal>
              <h3 className="font-display text-2xl font-bold text-[var(--fg-strong)] sm:text-3xl">
                CCTV Recording Storage Estimator
              </h3>
            </ScrollReveal>
            <p className="max-w-md text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              Estimate hard-drive space based on camera count, resolution, H.265 compression, and
              retention days (includes a 10% safety margin).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div>
                <label
                  htmlFor="calc-cams"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Number of Cameras
                </label>
                <input
                  id="calc-cams"
                  type="number"
                  min={1}
                  max={128}
                  value={cameras}
                  onChange={(e) => setCameras(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-res"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Camera Resolution
                </label>
                <select
                  id="calc-res"
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                >
                  <option value="2">2 MP (1080p)</option>
                  <option value="4">4 MP</option>
                  <option value="5">5 MP</option>
                  <option value="8">8 MP (4K)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-codec"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Video Compression
                </label>
                <select
                  id="calc-codec"
                  value={String(codecFactor)}
                  onChange={(e) => setCodecFactor(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                >
                  <option value="1">H.264</option>
                  <option value="0.5">H.265 (Recommended)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-mode"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Recording Mode
                </label>
                <select
                  id="calc-mode"
                  value={String(modeFactor)}
                  onChange={(e) => setModeFactor(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                >
                  <option value="1">Continuous (24/7)</option>
                  <option value="0.3">Motion Triggered</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <label htmlFor="calc-days">Retention Period</label>
                  <span className="font-mono-tech text-sm text-[var(--fg-strong)]">
                    {days} Days
                  </span>
                </div>
                <input
                  id="calc-days"
                  type="range"
                  min={7}
                  max={90}
                  step={1}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="pistachio-slider mt-3 w-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Estimated Storage Required
                </span>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-bold text-[var(--fg-strong)]">
                    {calc.totalTb.toFixed(calc.totalTb < 10 ? 1 : 0)} TB
                  </span>
                  <span className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                    Recommended: {calc.recommendedLabel}
                  </span>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-soft)]">
                  <div
                    className="h-full rounded-full bg-[var(--forest)] transition-all duration-300 dark:bg-[#B7D7A8]"
                    style={{ width: `${calc.meterPct}%` }}
                  />
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 text-xs">
                <div>
                  <dt className="text-[var(--muted)]">Per Camera / Day</dt>
                  <dd className="mt-0.5 font-mono-tech text-sm font-bold text-[var(--fg-strong)]">
                    {calc.perCamPerDayGb.toFixed(1)} GB
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">All Cameras / Day</dt>
                  <dd className="mt-0.5 font-mono-tech text-sm font-bold text-[var(--fg-strong)]">
                    {calc.allPerDayGb.toFixed(1)} GB
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
