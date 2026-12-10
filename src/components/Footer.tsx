import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { BUSINESS, LOCATION, hasStreetAddress } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-soft)] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 text-[var(--fg-strong)]">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-sm">
                <Image
                  src={BUSINESS.logoLightPath}
                  alt={`${BUSINESS.name} logo`}
                  fill
                  sizes="48px"
                  className="object-contain dark:hidden"
                />
                <Image
                  src={BUSINESS.logoDarkPath}
                  alt={`${BUSINESS.name} logo`}
                  fill
                  sizes="48px"
                  className="hidden object-contain dark:block"
                />
              </span>
              <span className="font-display text-base font-bold">{BUSINESS.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--muted)]">
              {BUSINESS.tagline}. {BUSINESS.serviceNote}.
            </p>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[var(--muted)]">
              <li><Link href="/" className="hover:text-[var(--fg-strong)]">Home</Link></li>
              <li><a href="/#showcase" className="hover:text-[var(--fg-strong)]">3D Showroom</a></li>
              <li><Link href="/services" className="hover:text-[var(--fg-strong)]">Services</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--fg-strong)]">Blog</Link></li>
              <li><Link href="/about" className="hover:text-[var(--fg-strong)]">About</Link></li>
              <li><Link href="/about#why-us" className="hover:text-[var(--fg-strong)]">Why Choose Us</Link></li>
              <li><Link href="/gallery" className="hover:text-[var(--fg-strong)]">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--fg-strong)]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">
              Direct Contact
            </h3>
            <div className="mt-3 space-y-2 text-sm text-[var(--fg-strong)]">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
              >
                <PhoneCall className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="flex items-center gap-2 break-all hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                {BUSINESS.email}
              </a>
            </div>

            <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                <span>{BUSINESS.hours}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                <span>
                  {hasStreetAddress()
                    ? [LOCATION.street, LOCATION.locality, LOCATION.region, LOCATION.postalCode]
                        .filter(Boolean)
                        .join(", ")
                    : LOCATION.serviceAreas.length > 0
                      ? `Serving ${LOCATION.serviceAreas.join(", ")}`
                      : "Serving homes, shops and worksites across the region"}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </span>
          <span>Electrical · CCTV · Solar · RO · Plumbing</span>
        </div>
      </div>
    </footer>
  );
}
