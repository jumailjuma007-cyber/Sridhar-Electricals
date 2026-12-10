import React from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { ScrollReveal } from "./ScrollReveal";

export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonials" className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              What customers say
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Feedback shared by customers after installation, service or repair work.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.06}>
              <figure className="glass-panel flex h-full flex-col rounded-3xl p-6">
                <Quote className="h-7 w-7 text-[#8FC07A] dark:text-[#B7D7A8]" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[var(--fg)]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="flex items-center gap-1 text-[#6FA85B] dark:text-[#B7D7A8]">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[var(--fg-strong)]">
                    {item.name}
                    {item.location ? `, ${item.location}` : ""}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {item.service}
                    {item.source ? ` · ${item.source}` : ""}
                  </p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
