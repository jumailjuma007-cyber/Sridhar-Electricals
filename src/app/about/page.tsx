import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About the Workshop",
  description:
    "Sridhar Electrical Professional Work Shop installs, maintains and repairs CCTV systems and electrical installations for homes, shops, offices and small industrial sites.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <AboutSection />
      <WhyChooseUsSection />
      <CtaBand />
    </main>
  );
}
