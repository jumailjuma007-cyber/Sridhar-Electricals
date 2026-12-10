"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./Providers";
import { BUSINESS } from "@/data/business";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    window.dispatchEvent(
      new Event(mobileOpen ? "overlay:open" : "overlay:close")
    );
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pillId = hoveredId ?? pathname;

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      {/* Frosted scrim so content never peeks through the floating gap */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%+0.75rem)] bg-[var(--bg)]/80 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div
          className={`relative overflow-hidden rounded-2xl border border-[#183D2B]/12 transition-shadow duration-500 dark:border-white/20 ${
            scrolled
              ? "shadow-[0_22px_50px_-20px_rgba(24,61,43,0.35)] dark:shadow-[0_22px_55px_-18px_rgba(6,18,12,0.7)]"
              : "shadow-[0_14px_36px_-24px_rgba(24,61,43,0.28)] dark:shadow-[0_14px_38px_-22px_rgba(6,18,12,0.55)]"
          }`}
        >
          {/* Gradient backdrop: pistachio in light, forest in dark */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(115deg,#F3FAEE_0%,#E1EFD7_46%,#CEE6C1_100%)] dark:bg-[linear-gradient(115deg,#07130D_0%,#10291D_46%,#1C4A34_100%)]"
          />

          {/* Ambient colour blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="nav-blob nav-blob--a" />
            <span className="nav-blob nav-blob--b" />
            <span className="nav-blob nav-blob--c" />
          </div>

          {/* Frosted glass fill */}
          <div
            aria-hidden
            className={`absolute inset-0 backdrop-blur-xl transition-colors duration-500 ${
              scrolled
                ? "bg-white/75 dark:bg-white/15"
                : "bg-white/55 dark:bg-white/10"
            }`}
          />

          {/* Top specular highlight + soft sheen */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-white/70"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent dark:from-white/[0.14]"
          />

          <div className="relative flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
            {/* Logo */}
            <Link
              href="/"
              aria-label={`${BUSINESS.name} home`}
              className="group flex shrink-0 items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D2B]/50 dark:focus-visible:ring-white/60"
            >
              <span className="relative block h-14 w-24 shrink-0 sm:h-16 sm:w-32">
                <Image
                  src={BUSINESS.logoLightPath}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 128px, 96px"
                  className="object-contain dark:hidden"
                  priority
                />
                <Image
                  src={BUSINESS.logoDarkPath}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 128px, 96px"
                  className="hidden object-contain dark:block"
                  priority
                />
              </span>
            </Link>

            {/* Centered links */}
            <nav
              aria-label="Primary Navigation"
              className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-[#183D2B]/8 bg-white/35 p-1 backdrop-blur-md lg:flex dark:border-white/10 dark:bg-black/20"
            >
              {NAV_LINKS.map((link) => {
                const isPill = pillId === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredId(link.href)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(link.href)}
                    onBlur={() => setHoveredId(null)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="relative rounded-full px-4 py-2 text-[13px] font-medium"
                  >
                    {isPill && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full border border-[#183D2B]/10 bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_16px_-8px_rgba(24,61,43,0.3)] dark:border-white/25 dark:bg-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_-8px_rgba(0,0,0,0.7)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        isPill
                          ? "text-[#10291D] dark:text-white"
                          : "text-[#10291D]/60 dark:text-white/65"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#183D2B]/12 bg-white/50 text-[#183D2B] transition hover:border-[#183D2B]/25 hover:bg-white/80 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <motion.div
                  key={theme}
                  initial={{ rotate: -35, scale: 0.75 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === "light" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                </motion.div>
              </button>

              <Link
                href="/contact"
                className="group hidden items-center gap-1.5 rounded-full bg-[#183D2B] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_26px_-12px_rgba(24,61,43,0.7)] transition hover:bg-[#10291D] sm:inline-flex dark:bg-[#B7D7A8] dark:text-[#10291D] dark:shadow-[0_10px_26px_-10px_rgba(183,215,168,0.7)] dark:hover:bg-[#E8F2E3]"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#183D2B]/12 bg-white/50 text-[#183D2B] transition hover:border-[#183D2B]/25 hover:bg-white/80 lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-white/85 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-[#183D2B]/10 bg-white/92 shadow-[0_24px_60px_-24px_rgba(24,61,43,0.4)] backdrop-blur-xl lg:hidden dark:border-white/15 dark:bg-[#0B1B13]/95 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
            >
              <nav className="flex flex-col gap-1 p-3" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive(link.href)
                        ? "bg-[#183D2B]/8 text-[#10291D] dark:bg-white/10 dark:text-white"
                        : "text-[#10291D]/65 hover:bg-[#183D2B]/5 hover:text-[#10291D] dark:text-white/70 dark:hover:bg-white/5 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#183D2B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#10291D] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
                >
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
