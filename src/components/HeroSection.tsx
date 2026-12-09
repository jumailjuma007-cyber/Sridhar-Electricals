"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, ArrowRight, PhoneCall, Shield, Zap } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { MagneticLink } from "./MagneticButton";

const HeroCanvas = dynamic(
  () => import("./three/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] sm:h-[420px] lg:h-[500px]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#B7D7A8] border-t-[var(--forest)]" />
      </div>
    ),
  }
);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="pistachio-gradient relative flex min-h-[calc(100vh-68px)] items-center overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--fg-strong)] sm:text-5xl lg:text-6xl">
            Powering Your Space.{" "}
            <span className="bg-gradient-to-r from-[#183D2B] via-[#3A7550] to-[#6FA85B] bg-clip-text text-transparent dark:from-[#B7D7A8] dark:via-[#E8F2E3] dark:to-[#8FC07A]">
              Protecting What Matters.
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {BUSINESS.name} delivers complete Electrical installation &amp; service, CCTV
            surveillance, Solar Power Systems, RO Water Purifier service, and Plumbing works —
            engineered for safety, clarity, and long-term reliability.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticLink
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--forest)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#183D2B]/20 transition hover:bg-[var(--dark-green)] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3] sm:text-base"
            >
              Get Free Consultation
              <ArrowRight className="h-4 w-4" />
            </MagneticLink>

            <MagneticLink
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] px-6 py-3.5 text-sm font-semibold text-[var(--fg-strong)] backdrop-blur-md transition hover:border-[#B7D7A8] hover:bg-[var(--bg-soft)] sm:text-base"
            >
              Explore Our Solutions
            </MagneticLink>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-2xl px-3 py-3 text-sm font-semibold text-[var(--fg-strong)] transition hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
            >
              <PhoneCall className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div className="hero-reveal mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "CCTV & Security",
                sub: "12 camera categories",
              },
              {
                icon: Zap,
                title: "Electrical & Solar",
                sub: "Wiring, DBs & solar power",
              },
              {
                icon: PhoneCall,
                title: "RO & Plumbing",
                sub: "Purifiers, piping & repairs",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-panel flex items-start gap-3 rounded-2xl p-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--forest)] dark:text-[#B7D7A8]">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[var(--fg-strong)]">{item.title}</p>
                  <p className="text-[11px] text-[var(--muted)]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 3D CCTV Camera */}
        <div className="lg:col-span-6">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-2 sm:p-4">
            <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3 py-1 text-[11px] font-mono-tech font-medium text-[var(--fg-strong)] backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#6FA85B]" />
              INTERACTIVE 3D · MOVE POINTER
            </div>
            <HeroCanvas />
          </div>
        </div>
      </div>

      <a
        href="#showcase"
        aria-label="Scroll to 3D CCTV Showcase"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted)] backdrop-blur-md transition hover:text-[var(--fg-strong)] md:inline-flex"
      >
        <span>Scroll to explore 12 3D cameras</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
