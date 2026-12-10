import type { Metadata } from "next";
import { ServicesSection } from "@/components/ServicesSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { GENERAL_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Electrical installation and service, CCTV surveillance, solar power systems, RO water purifier service, and plumbing works for homes, shops, and commercial sites.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesSection />
      <FaqSection faqs={GENERAL_FAQS} />
      <CtaSection />
    </main>
  );
}
