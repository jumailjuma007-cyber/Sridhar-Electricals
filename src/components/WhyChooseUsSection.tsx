"use client";

import React from "react";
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

export function WhyChooseUsSection() {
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
      </div>
    </section>
  );
}
