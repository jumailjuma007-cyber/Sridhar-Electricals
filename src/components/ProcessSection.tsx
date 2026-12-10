import React from "react";
import { ClipboardCheck, FileText, Handshake, Wrench } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const STEPS = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Site survey",
    text: "We check the property, entry points, power and existing wiring before recommending any hardware.",
  },
  {
    step: "02",
    icon: FileText,
    title: "Itemised quote",
    text: "You get a clear breakdown of the work, materials and options — no vague lumpsum or surprise extras.",
  },
  {
    step: "03",
    icon: Wrench,
    title: "Clean install",
    text: "Cabling is routed neatly, circuits and cameras are labelled, and everything is tested on site.",
  },
  {
    step: "04",
    icon: Handshake,
    title: "Handover & support",
    text: "We walk you through app viewing, playback and safe operation, and stay reachable for support.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="pistachio-gradient border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              How the work gets done
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              One workshop from the first visit to the final walkthrough, so nothing is lost
              between a salesperson and the person doing the job.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, index) => (
            <ScrollReveal key={item.step} delay={index * 0.06}>
              <div className="glass-panel relative h-full rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--forest)] text-[#B7D7A8] dark:bg-[#B7D7A8] dark:text-[#10291D]">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#6FA85B] dark:text-[#B7D7A8]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[var(--fg-strong)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
