"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { CatalogueSection } from "@/components/CatalogueSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  const [preselectedSubject, setPreselectedSubject] = useState("");

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ShowcaseSection onSelectEnquiry={setPreselectedSubject} />
        <ServicesSection onEnquireService={setPreselectedSubject} />
        <WhyChooseUsSection />
        <CatalogueSection onEnquireProduct={setPreselectedSubject} />
        <GallerySection />
        <ContactSection preselectedSubject={preselectedSubject} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
