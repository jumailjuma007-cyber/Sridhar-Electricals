export type BeforeAfterCategory = "Solar Systems" | "RO Systems" | "Plumbing Works";

export interface BeforeAfterCase {
  id: string;
  category: BeforeAfterCategory;
  title: string;
  caption: string;
  beforeImg: string;
  beforeAlt: string;
  beforeCredit: string;
  afterImg: string;
  afterAlt: string;
  afterCredit: string;
}

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "ba-solar",
    category: "Solar Systems",
    title: "Residential Rooftop Solar Array Installation",
    caption:
      "Mounted galvanized roof rails and wired high-efficiency photovoltaic modules with DC/AC surge protection. Transformed an unused roof into a clean 3 kW solar power generation setup.",
    beforeImg: "/images/before-after/solar-before.jpg",
    beforeAlt: "Technicians installing mounting rails and photovoltaic modules on a bare residential roof",
    beforeCredit: "Stefan Thiesen (Wikimedia Commons, CC BY-SA 3.0)",
    afterImg: "/images/before-after/solar-after.jpg",
    afterAlt: "Completed 3 kW residential rooftop solar panel array cleanly aligned and operational",
    afterCredit: "Dr. Chinchu C. (Wikimedia Commons, CC BY 4.0)",
  },
  {
    id: "ba-ro",
    category: "RO Systems",
    title: "Multi-Stage RO Water Purifier Setup & Calibration",
    caption:
      "Replaced loose, unserviced filter cartridges and inlet tubing with a neatly mounted multi-stage RO + UV purification unit. Flushed membranes and calibrated TDS levels for safe drinking water.",
    beforeImg: "/images/before-after/ro-before.jpg",
    beforeAlt: "Open reverse osmosis filter assembly and tubing during pre-installation inspection",
    beforeCredit: "Mas mufti (Wikimedia Commons, CC BY-SA 3.0)",
    afterImg: "/images/before-after/ro-after.jpg",
    afterAlt: "Completed compact wall-mounted RO water purifier unit with sealed tubing",
    afterCredit: "Parvathisri (Wikimedia Commons, CC BY-SA 4.0)",
  },
  {
    id: "ba-plumbing",
    category: "Plumbing Works",
    title: "PEX & Compression Manifold Pipe Upgrade",
    caption:
      "Upgraded worn rigid supply joints using precision cutting tools and leak-proof compression connectors. Pressure-tested the new water lines for reliable, drip-free household distribution.",
    beforeImg: "/images/before-after/plumbing-before.jpg",
    beforeAlt: "Plumbing installation tools, loose PEX tubing, and transition fittings before assembly",
    beforeCredit: "Tomwsulcer (Wikimedia Commons, CC BY-SA 3.0)",
    afterImg: "/images/before-after/plumbing-after.jpg",
    afterAlt: "Completed PEX compression connectors and neatly joined water supply fittings",
    afterCredit: "Tomwsulcer (Wikimedia Commons, CC BY-SA 3.0)",
  },
];
