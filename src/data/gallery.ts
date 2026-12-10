export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "CCTV Installation"
    | "Electrical Work"
    | "Solar & RO Systems"
    | "Plumbing Works"
    | "Our Store";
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
 * Uses the photographs in /public/images/gallery/ alongside service capability previews.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Outdoor CCTV Mounting & Dusk Calibration",
    category: "CCTV Installation",
    scopeNote: "Original workshop installation photo",
    description:
      "Weatherproof exterior camera mounting positioned under eaves for clear dusk and night-time perimeter coverage.",
    linkHref: "/contact",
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
    linkHref: "/contact",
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
    linkHref: "/contact",
    linkLabel: "Plan Shop Coverage",
    imageSrc: "/images/gallery/install-hands.jpg",
    imageAlt: "Technician installing and aligning a security camera",
    visualType: "retail-dome",
  },
  {
    id: "gal-6",
    title: "Solar-Powered Off-Grid CCTV System",
    category: "Solar & RO Systems",
    scopeNote: "Original workshop solar CCTV photo",
    description:
      "Solar panel and battery-backed surveillance setup for farms, open plots, and sites without reliable grid power.",
    linkHref: "/contact",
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
    linkHref: "/contact",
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
    linkHref: "/contact",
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
    linkHref: "/contact",
    linkLabel: "Enquire for Backup",
    visualType: "inverter-ups",
  },
  {
    id: "gal-10",
    title: "RO Purifier Components & Filtration Stages",
    category: "Solar & RO Systems",
    scopeNote: "Product reference image supplied by the business",
    description:
      "A visual overview of RO, UV, UF and TDS purifier components and their filtration stages.",
    imageSrc: "/images/gallery/ro-purifier-components.png",
    imageAlt: "RO water purifier with labelled filters, UV sterilizer and storage tank",
    visualType: "ro-purifier",
  },
  {
    id: "gal-11",
    title: "CCTV Camera Testing Equipment",
    category: "CCTV Installation",
    scopeNote: "Product reference image supplied by the business",
    description:
      "A portable CCTV tester reference showing common analog camera, IP, PoE and cable testing features.",
    imageSrc: "/images/gallery/cctv-camera-tester.png",
    imageAlt: "Portable CCTV camera tester with video, network and cable testing connections",
    visualType: "perimeter-cctv",
  },
  {
    id: "gal-12",
    title: "Solar Panel Sizes & Specifications",
    category: "Solar & RO Systems",
    scopeNote: "Product reference image supplied by the business",
    description:
      "Compare example 220 W and 550 W monocrystalline solar panels and their listed specifications.",
    linkHref: "/services",
    linkLabel: "Explore Solar Services",
    imageSrc: "/images/gallery/solar-panel-reference.png",
    imageAlt: "Reference chart comparing 550 watt and 220 watt solar panels",
    visualType: "solar-array",
  },
  {
    id: "gal-13",
    title: "Residential & Industrial Electrical Installations",
    category: "Electrical Work",
    scopeNote: "Service reference image supplied by the business",
    description:
      "Examples of residential wiring, lighting, distribution boards, industrial panels and cable tray work.",
    linkHref: "/services",
    linkLabel: "Explore Electrical Services",
    imageSrc: "/images/gallery/electrical-installations.png",
    imageAlt: "Residential and industrial electrical installation examples",
    visualType: "db-dressing",
  },
  {
    id: "gal-14",
    title: "Home & Industrial Wiring Diagrams",
    category: "Electrical Work",
    scopeNote: "General wiring reference image supplied by the business",
    description:
      "A visual reference for common single-phase and three-phase layouts, protection devices and earthing.",
    linkHref: "/services",
    linkLabel: "Explore Electrical Services",
    imageSrc: "/images/gallery/electrical-wiring-diagrams.png",
    imageAlt: "Reference diagrams for home and industrial electrical wiring and earthing",
    visualType: "conduit-run",
  },
  {
    id: "gal-15",
    title: "RO Purifier Types & Models",
    category: "Solar & RO Systems",
    scopeNote: "Product reference image supplied by the business",
    description:
      "An overview of domestic, under-sink, commercial and industrial RO purifier types and filtration stages.",
    imageSrc: "/images/gallery/ro-purifier-types.png",
    imageAlt: "Reference guide to domestic and commercial RO purifier types and stages",
    visualType: "ro-purifier",
  },
  {
    id: "gal-16",
    title: "LT Meter Panel Board Types",
    category: "Electrical Work",
    scopeNote: "Product reference image supplied by the business",
    description:
      "Examples of LT meter boxes, multi-meter panels, outdoor panels and panels with power-factor correction.",
    imageSrc: "/images/gallery/lt-meter-panels.png",
    imageAlt: "Examples of LT meter panel boards and meter box installations",
    visualType: "db-dressing",
  },
  {
    id: "gal-17",
    title: "Visit the Sridhar Electricals Store",
    category: "Our Store",
    scopeNote: "Storefront photo supplied by the business",
    description:
      "A photo of the Sridhar Electricals storefront in Hosur.",
    linkHref: "/contact",
    linkLabel: "Contact Us",
    imageSrc: "/images/gallery/sridhar-storefront.png",
    imageAlt: "Sridhar Electricals storefront sign",
    visualType: "inverter-ups",
  },
];
