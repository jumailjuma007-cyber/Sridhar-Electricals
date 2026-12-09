"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hello Sridhar Electrical Professional Work Shop, I would like to enquire about CCTV / Electrical services."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sridhar Electrical on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#B7D7A8]/50 bg-[#183D2B] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#10291D]/30 transition hover:scale-105 hover:bg-[#10291D] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
