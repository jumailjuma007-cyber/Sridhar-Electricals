import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { GENERAL_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description:
    "Request a free site survey and quote for CCTV installation, electrical work, solar power systems, RO water purifiers, or plumbing works.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <ContactSection />
      </Suspense>
      <FaqSection
        faqs={GENERAL_FAQS}
        title="Before you call"
        subtitle="A few quick answers about quotes, service areas and the kind of work we take on."
      />
    </main>
  );
}
