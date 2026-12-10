export interface ServiceItem {
  id: string;
  title: string;
  category: "CCTV & Security" | "Electrical" | "Solar Power" | "RO & Plumbing";
  shortDesc: string;
  imageSrc: string;
  imageAlt: string;
  details: string[];
  deliverables: string;
  iconName:
    | "camera"
    | "wrench"
    | "shield-alert"
    | "arrow-up-circle"
    | "zap"
    | "settings"
    | "activity"
    | "cpu"
    | "sun"
    | "droplets"
    | "pipette";
}

/**
 * Editable Services List:
 * Covers CCTV, Electrical, Solar Power Systems, RO Water Purifier & Plumbing Works.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "cctv-installation",
    title: "CCTV Camera Installation",
    category: "CCTV & Security",
    shortDesc:
      "Site-surveyed camera placement, neat conduit cabling, DVR/NVR setup and mobile viewing configuration.",
    imageSrc: "/images/gallery/install-hands.jpg",
    imageAlt: "Technician installing and aligning a security camera",
    details: [
      "On-site blind-spot assessment for homes, shops and commercial spaces",
      "Structured PVC/GI conduit routing and weatherproof junction boxes",
      "DVR/NVR hard-disk sizing, recording schedules and phone app handover",
    ],
    deliverables: "Tested cameras, labelled cabling, mobile & desktop playback setup",
    iconName: "camera",
  },
  {
    id: "cctv-maintenance",
    title: "CCTV Maintenance",
    category: "CCTV & Security",
    shortDesc:
      "Scheduled lens cleaning, hard-drive health checks, connector inspection and angle realignment.",
    imageSrc: "/images/gallery/cctv-dusk.jpg",
    imageAlt: "Outdoor CCTV camera mounted under a building eave",
    details: [
      "Dust and moisture cleaning on domes, bullets and IR glass",
      "Storage retention verification and S.M.A.R.T. disk diagnostics",
      "Power supply (SMPS/PoE) voltage checks and weather-seal inspection",
    ],
    deliverables: "Preventive inspection checklist and recording health verification",
    iconName: "wrench",
  },
  {
    id: "cctv-repair",
    title: "CCTV Repair",
    category: "CCTV & Security",
    shortDesc:
      "Fast fault finding for no-video channels, offline cameras, recorder beeps or damaged cables.",
    imageSrc: "/images/gallery/cctv-camera-tester.png",
    imageAlt: "CCTV camera tester with video and network testing connections",
    details: [
      "Tracing BNC, RJ45, PoE injector and power adapter failures",
      "Replacing faulty SMPS units, damaged pigtails and corroded joints",
      "DVR/NVR firmware recovery and hard-drive replacement",
    ],
    deliverables: "Root-cause diagnosis and restored live & recorded feeds",
    iconName: "shield-alert",
  },
  {
    id: "security-upgrades",
    title: "Security Camera Upgrades",
    category: "CCTV & Security",
    shortDesc:
      "Transition from older analog systems to sharper HD or IP cameras with minimal disruption.",
    imageSrc: "/images/gallery/solar-cctv.jpg",
    imageAlt: "Solar panel powering an outdoor CCTV camera",
    details: [
      "Evaluating existing coaxial or Cat6 runs for upgrade compatibility",
      "Upgrading to colour night vision, higher resolution or AI-capable units",
      "Expanding channel capacity and increasing storage retention days",
    ],
    deliverables: "Modernized surveillance clarity with clean hardware swap",
    iconName: "arrow-up-circle",
  },
  {
    id: "electrical-installation",
    title: "Electrical Installation & Wiring",
    category: "Electrical",
    shortDesc:
      "Complete residential, shop and commercial electrical wiring, distribution boards, MCBs, inverter/UPS and lighting setups.",
    imageSrc: "/images/gallery/electrical-installations.png",
    imageAlt: "Residential and industrial electrical installations",
    details: [
      "New house & commercial wiring, DB dressing, earthing checks and load balancing",
      "Switchboard, inverter/UPS backup, motor starter and dedicated appliance circuits",
      "Indoor, outdoor, industrial and security flood-lighting installation",
    ],
    deliverables: "Neat, load-tested electrical circuits with clear circuit labelling",
    iconName: "zap",
  },
  {
    id: "electrical-maintenance",
    title: "Electrical Maintenance",
    category: "Electrical",
    shortDesc:
      "Routine panel inspection, loose-terminal tightening, breaker testing and preventive care.",
    imageSrc: "/images/gallery/lt-meter-panels.png",
    imageAlt: "Examples of LT electrical meter panels and meter boxes",
    details: [
      "Checking distribution boards for overheating or loose lugs",
      "Testing RCCB/ELCB trip response and earthing continuity",
      "Preventive servicing for shop, office and workshop power lines",
    ],
    deliverables: "Safer power distribution and reduced unexpected downtime",
    iconName: "settings",
  },
  {
    id: "electrical-repair",
    title: "Electrical Repair",
    category: "Electrical",
    shortDesc:
      "Reliable troubleshooting for tripping breakers, voltage drops, short circuits and faulty switches.",
    imageSrc: "/images/gallery/electrical-wiring-diagrams.png",
    imageAlt: "Home and industrial electrical wiring diagrams",
    details: [
      "Isolating earth leakage, overloaded circuits and burnt contacts",
      "Replacing damaged MCBs, sockets, regulators and concealed joints",
      "Restoring power safely with proper insulation and testing",
    ],
    deliverables: "Diagnosed fault resolution and safety-checked restoration",
    iconName: "activity",
  },
  {
    id: "smart-security",
    title: "Smart Security Solutions",
    category: "CCTV & Security",
    shortDesc:
      "Integrated Wi-Fi/4G cameras, motion alerts, solar off-grid units and remote phone monitoring.",
    imageSrc: "/images/gallery/cctv-dusk.jpg",
    imageAlt: "Outdoor CCTV camera mounted under a building eave",
    details: [
      "App-based push alerts for entrances, gates and sensitive zones",
      "Solar + 4G camera setups for remote plots without grid power",
      "Coordinated electrical backup (UPS/inverter) so cameras stay online",
    ],
    deliverables: "Connected security with reliable backup power integration",
    iconName: "cpu",
  },
  {
    id: "solar-installation",
    title: "Solar Power System Installation",
    category: "Solar Power",
    shortDesc:
      "Rooftop solar panel mounting, solar inverter & battery integration, DC/AC protection and maintenance.",
    imageSrc: "/images/gallery/solar-panel-reference.png",
    imageAlt: "Reference chart comparing solar panel sizes and specifications",
    details: [
      "On-grid, off-grid and hybrid rooftop solar panel installation",
      "Solar inverter, battery bank wiring, DCDB/ACDB surge protection and earthing",
      "Panel cleaning, voltage/generation checks and solar CCTV power setups",
    ],
    deliverables: "Safe, weatherproof solar array with tested inverter & battery backup",
    iconName: "sun",
  },
  {
    id: "ro-installation",
    title: "RO Water Purifier Installation & Service",
    category: "RO & Plumbing",
    shortDesc:
      "Domestic and commercial RO purifier installation, filter & membrane replacement, TDS testing and repair.",
    imageSrc: "/images/gallery/ro-purifier-types.png",
    imageAlt: "Domestic and commercial RO purifier types and filtration stages",
    details: [
      "Wall-mounted & under-sink RO + UV + UF purifier installation with inlet/reject piping",
      "Sediment, carbon, RO membrane and mineral cartridge replacement",
      "Booster pump repair, SMPS checks and TDS water quality testing",
    ],
    deliverables: "Leak-free installation, flushed filters and verified TDS output",
    iconName: "droplets",
  },
  {
    id: "plumbing-works",
    title: "Plumbing Works & Pipe Fitting",
    category: "RO & Plumbing",
    shortDesc:
      "Residential & commercial plumbing, water tank & motor piping, bathroom/kitchen fittings and leak repairs.",
    imageSrc: "/images/gallery/ro-purifier-components.png",
    imageAlt: "RO purifier components with inlet and filter tubing",
    details: [
      "CPVC, UPVC and PVC water supply & drainage line installation",
      "Overhead tank, booster/borewell motor connections and float-valve setup",
      "Tap, mixer, flush-tank, sink fitting and concealed/open leak repairs",
    ],
    deliverables: "Pressure-tested, leak-free plumbing lines and clean fixture mounting",
    iconName: "pipette",
  },
];
