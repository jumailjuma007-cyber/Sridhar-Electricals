import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { faqsForCategory } from "@/data/faqs";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.id === slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.shortDesc,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      title: `${service.title} | ${BUSINESS.shortName}`,
      description: service.shortDesc,
      url: `${siteUrl}/services/${service.id}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.id === slug);
  if (!service) notFound();

  const faqs = faqsForCategory(service.category);
  const related = SERVICES.filter(
    (item) => item.category === service.category && item.id !== service.id
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDesc,
    serviceType: service.category,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: "+919786806778",
      url: siteUrl,
    },
    areaServed: "India",
    url: `${siteUrl}/services/${service.id}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <main>
      <section className="pistachio-gradient border-t border-[var(--border)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--fg-strong)]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            All services
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                {service.category}
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--fg-strong)] sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {service.shortDesc}
              </p>

              <h2 className="mt-9 font-display text-xl font-bold text-[var(--fg-strong)]">
                What the work covers
              </h2>
              <ul className="mt-4 space-y-3">
                {service.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA85B] dark:text-[#B7D7A8]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] p-4 text-sm text-[var(--fg)]">
                <strong className="font-semibold text-[var(--fg-strong)]">
                  Standard handover:
                </strong>{" "}
                {service.deliverables}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[var(--fg-strong)]">
                  Request a free site survey
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Share your location and requirement. We assess the site before quoting — no
                  vague estimate.
                </p>
                <div className="mt-6 space-y-3">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(service.title)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--forest)] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--dark-green)] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
                  >
                    Enquire About This Service
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Sridhar Electrical, I would like a quotation for ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--fg-strong)] transition hover:border-[#B7D7A8] hover:bg-[var(--bg-soft)]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
                    WhatsApp
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold text-[var(--fg-strong)] transition hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
                  >
                    <PhoneCall className="h-4 w-4 text-[#6FA85B] dark:text-[#B7D7A8]" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              {related.length > 0 && (
                <div className="mt-6">
                  <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Related services
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {related.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/services/${item.id}`}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--fg-strong)] transition hover:border-[#B7D7A8] hover:bg-[var(--bg-soft)]"
                        >
                          {item.title}
                          <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={faqs}
        title={`${service.category} questions`}
        subtitle={`Common questions about ${service.title.toLowerCase()} and how we quote the work.`}
      />
      <CtaSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </main>
  );
}
