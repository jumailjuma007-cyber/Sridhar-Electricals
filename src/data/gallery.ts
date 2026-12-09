export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "CCTV Installation"
    | "Electrical Work"
    | "Solar & RO Systems"
    | "Plumbing Works"
    | "Before & After";
  scopeNote: string;
  description: string;
  linkHref: string;
  linkLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  visualType:
    | "perimeter-cctv"
    | "db-dressing"
    | "retail-dome"
    | "rack-wiring"
    | "conduit-run"
    | "night-ir"
    | "solar-array"
    | "ro-purifier"
    | "plumbing-piping"
    | "inverter-ups";
}

/**
 * Our Work Gallery Items.
 * Uses the original photographs in /public/images/gallery/ alongside service capability previews.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Outdoor CCTV Mounting & Dusk Calibration",
    category: "CCTV Installation",
    scopeNote: "Original workshop installation photo",
    description:
      "Weatherproof exterior camera mounting positioned under eaves for clear dusk and night-time perimeter coverage.",
    linkHref: "#contact",
    linkLabel: "Request Similar Setup",
    imageSrc: "/images/gallery/cctv-dusk.jpg",
    imageAlt: "Outdoor CCTV camera mounted under a building eave at dusk",
    visualType: "perimeter-cctv",
  },
  {
    id: "gal-2",
    title: "Distribution Board Dressing & MCB Wiring",
    category: "Electrical Work",
    scopeNote: "Original workshop electrical panel photo",
    description:
      "Neatly dressed phase/neutral busbars, RCCB/MCB protection and organized circuit routing inside the main panel.",
    linkHref: "#contact",
    linkLabel: "Book Electrical Work",
    imageSrc: "/images/gallery/panel-wiring.jpg",
    imageAlt: "Organized electrical distribution board wiring with MCBs",
    visualType: "db-dressing",
  },
  {
    id: "gal-3",
    title: "Precision Camera Mounting & Conduit Setup",
    category: "CCTV Installation",
    scopeNote: "Original workshop installation photo",
    description:
      "Hands-on camera alignment, secure bracket fastening, and neat conduit termination before final handover.",
    linkHref: "#contact",
    linkLabel: "Plan Shop Coverage",
    imageSrc: "/images/gallery/install-hands.jpg",
    imageAlt: "Technician installing and aligning a security camera",
    visualType: "retail-dome",
  },
  {
    id: "gal-4",
    title: "Structured NVR & Conduit Dressing (After)",
    category: "Before & After",
    scopeNote: "Original workshop before & after photo",
    description:
      "Transforming tangled loose adapters and exposed cables into a clean, labelled, surge-protected wall installation.",
    linkHref: "#contact",
    linkLabel: "Upgrade Existing Setup",
    imageSrc: "/images/gallery/after-wiring.jpg",
    imageAlt: "Clean structured wiring and conduit after remediation",
    visualType: "rack-wiring",
  },
  {
    id: "gal-5",
    title: "Unorganized Wiring Assessment (Before)",
    category: "Before & After",
    scopeNote: "Original workshop before & after photo",
    description:
      "Example of exposed, unlabelled wiring and loose power leads prior to conduit dressing and junction box sealing.",
    linkHref: "#contact",
    linkLabel: "Enquire for Wiring",
    imageSrc: "/images/gallery/before-wiring.jpg",
    imageAlt: "Tangled unorganized wiring before professional dressing",
    visualType: "conduit-run",
  },
  {
    id: "gal-6",
    title: "Solar-Powered Off-Grid CCTV System",
    category: "Solar & RO Systems",
    scopeNote: "Original workshop solar CCTV photo",
    description:
      "Solar panel and battery-backed surveillance setup for farms, open plots, and sites without reliable grid power.",
    linkHref: "#contact",
    linkLabel: "Get Solar Quote",
    imageSrc: "/images/gallery/solar-cctv.jpg",
    imageAlt: "Solar panel powering an outdoor CCTV camera",
    visualType: "solar-array",
  },
  {
    id: "gal-7",
    title: "Wall-Mounted RO Water Purifier & TDS Setup",
    category: "Solar & RO Systems",
    scopeNote: "Service capability preview",
    description:
      "Clean inlet valve tapping, reject drain routing, cartridge flushing, and TDS calibration for homes and offices.",
    linkHref: "#contact",
    linkLabel: "Book RO Service",
    visualType: "ro-purifier",
  },
  {
    id: "gal-8",
    title: "Overhead Tank, Motor & CPVC Piping Layout",
    category: "Plumbing Works",
    scopeNote: "Service capability preview",
    description:
      "Pressure-tested CPVC/UPVC water supply lines, borewell motor connections, and float-valve installation.",
    linkHref: "#contact",
    linkLabel: "Book Plumbing Work",
    visualType: "plumbing-piping",
  },
  {
    id: "gal-9",
    title: "Home Inverter & Dedicated Backup Circuit",
    category: "Electrical Work",
    scopeNote: "Service capability preview",
    description:
      "Safe battery-inverter installation with dedicated backup lines for lights, fans, Wi-Fi, and CCTV recorders.",
    linkHref: "#contact",
    linkLabel: "Enquire for Backup",
    visualType: "inverter-ups",
  },
];
