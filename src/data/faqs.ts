export interface Faq {
  q: string;
  a: string;
}

/**
 * Editable FAQ content. Keep answers factual — do not add years of experience,
 * customer counts, warranty periods or prices that have not been confirmed.
 */
export const GENERAL_FAQS: Faq[] = [
  {
    q: "How do I get a quotation?",
    a: "Call or WhatsApp us with your requirement and location, or use the enquiry form. We assess the site first — entry points, power, existing wiring and hardware — then give an itemised quote for the work needed.",
  },
  {
    q: "Which areas do you serve?",
    a: "We work across the local region for homes, shops, offices and small industrial sites. Share your area or PIN code in the enquiry form and we will confirm whether a visit is possible.",
  },
  {
    q: "Do you handle maintenance and repairs, not just new installations?",
    a: "Yes. Alongside new installations we service and repair CCTV systems, electrical points and panels, solar inverters and batteries, RO purifiers and plumbing lines.",
  },
  {
    q: "Can one team handle electrical, CCTV, solar, RO and plumbing together?",
    a: "Yes. Coordinating the trades through one workshop avoids scheduling clashes and keeps cable routing, power points and backup planning consistent across the job.",
  },
];

export const CATEGORY_FAQS: Record<string, Faq[]> = {
  "CCTV & Security": [
    {
      q: "How many cameras will my property need?",
      a: "It depends on entries, blind spots and how much detail you need at gates or counters. We survey the site before recommending placements so channels are not wasted.",
    },
    {
      q: "Can I view recordings on my phone?",
      a: "We set up mobile and desktop viewing during handover, including playback and export basics, where the recorder supports it.",
    },
    {
      q: "How much recording storage do I need?",
      a: "Storage depends on camera count, resolution and how many days of retention you want. The storage guide on this site gives a starting estimate; the exact drive size is confirmed in the quote.",
    },
  ],
  Electrical: [
    {
      q: "Do you work on existing wiring or only new installations?",
      a: "Both. We handle new wiring, distribution boards and appliance circuits as well as fault finding, load checking, breaker replacement and repairs on existing installations.",
    },
    {
      q: "Will the power be off during work?",
      a: "Some circuits are isolated while work is carried out. We plan the sequence so essential points stay live where possible and tell you before switching anything off.",
    },
  ],
  "Solar Power": [
    {
      q: "What is the difference between on-grid, off-grid and hybrid solar?",
      a: "On-grid systems feed a solar inverter without batteries, off-grid systems run from batteries with no grid connection, and hybrid systems combine panels, batteries and grid backup. The right choice depends on your load and backup needs.",
    },
    {
      q: "Do you service existing solar systems?",
      a: "Yes — panel cleaning, inverter and battery checks, DC/AC protection inspection and wiring repairs are part of our solar maintenance work.",
    },
  ],
  "RO & Plumbing": [
    {
      q: "How often do RO filters and membranes need replacing?",
      a: "It depends on input water quality and usage. Sediment and carbon cartridges usually need more frequent replacement than the RO membrane; we test TDS and inspect the unit before recommending parts.",
    },
    {
      q: "Can you fix leaks without breaking the wall?",
      a: "We first trace the source and use accessible joints and fittings wherever possible. If concealed work is required, we explain the scope before starting.",
    },
  ],
};

export function faqsForCategory(category?: string): Faq[] {
  if (!category) return GENERAL_FAQS;
  return [...GENERAL_FAQS, ...(CATEGORY_FAQS[category] ?? [])];
}
