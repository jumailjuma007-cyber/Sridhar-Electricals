import type { Metadata } from "next";
import { GallerySection } from "@/components/GallerySection";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse CCTV, electrical, solar, RO, plumbing and store photos, plus product and service references.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <GallerySection />
      <CtaBand />
    </main>
  );
}
