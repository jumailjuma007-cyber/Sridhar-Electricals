export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  serviceId: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readTime: string;
  sections: BlogSection[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

/**
 * Blog posts — one in-depth article per service offered by the workshop.
 * Covers CCTV, Electrical, Solar Power, and RO & Plumbing services.
 */
export const BLOGS: BlogPost[] = [
  {
    slug: "cctv-camera-installation-guide",
    title: "CCTV Camera Installation: A Complete Guide for Homes and Shops",
    excerpt:
      "Everything you need to know before installing CCTV cameras — from site survey and camera placement to cabling, DVR/NVR setup, and mobile viewing.",
    serviceId: "cctv-installation",
    category: "CCTV & Security",
    coverImage: "/images/gallery/install-hands.jpg",
    coverAlt: "Technician installing and aligning a security camera",
    publishedAt: "2024-11-10",
    readTime: "6 min read",
    sections: [
      {
        heading: "Why CCTV installation matters",
        paragraphs: [
          "A well-installed CCTV system is the first line of defence for your home, shop, or office. It deters intruders, records evidence, and lets you check in remotely from your phone. But the system is only as good as its installation — poor camera placement or sloppy cabling creates blind spots and unreliable footage.",
        ],
      },
      {
        heading: "Step 1: Site survey and blind-spot assessment",
        paragraphs: [
          "Before any drilling begins, we walk the property to identify entry points, gates, driveways, staircases, and cash-handling areas. We mark camera positions that cover these zones while avoiding glare from direct sunlight and obstructions like tree branches or signage.",
        ],
        bullets: [
          "Main gates and perimeter boundaries",
          "Entry doors and reception areas",
          "Parking and vehicle access points",
          "Staircases and corridors",
          "Cash counters and stock rooms",
        ],
      },
      {
        heading: "Step 2: Camera selection and cabling",
        paragraphs: [
          "We recommend dome cameras for indoor areas and bullet cameras for outdoor perimeters. All cabling runs through PVC or GI conduit with weatherproof junction boxes, so wires stay protected from rodents, moisture, and accidental damage.",
        ],
      },
      {
        heading: "Step 3: DVR/NVR setup and mobile viewing",
        paragraphs: [
          "We size the hard disk based on how many days of recording you need, configure recording schedules (motion-triggered or continuous), and set up the phone app so you can view live and recorded feeds from anywhere.",
        ],
      },
      {
        heading: "Handover and what you get",
        paragraphs: [
          "Every installation ends with tested cameras, neatly labelled cabling, and a walkthrough of mobile and desktop playback. You also receive a preventive inspection checklist for ongoing maintenance.",
        ],
      },
    ],
  },
  {
    slug: "cctv-maintenance-checklist",
    title: "CCTV Maintenance: Keep Your Surveillance System Running Year-Round",
    excerpt:
      "Regular CCTV maintenance prevents blind spots, extends hard-drive life, and ensures your cameras record when it matters most. Here's our preventive care checklist.",
    serviceId: "cctv-maintenance",
    category: "CCTV & Security",
    coverImage: "/images/gallery/cctv-dusk.jpg",
    coverAlt: "Outdoor CCTV camera mounted under a building eave",
    publishedAt: "2024-11-17",
    readTime: "5 min read",
    sections: [
      {
        heading: "Why CCTV maintenance is essential",
        paragraphs: [
          "Dust on lenses, corroded connectors, and failing hard drives silently degrade your surveillance system. By the time you notice a problem, critical footage may already be missing. Scheduled maintenance catches issues before they become failures.",
        ],
      },
      {
        heading: "What our maintenance visit includes",
        paragraphs: [
          "We clean dome, bullet, and IR glass surfaces, inspect connectors and weather seals, check SMPS/PoE voltage, verify storage retention, and run S.M.A.R.T. diagnostics on recording drives.",
        ],
        bullets: [
          "Lens and dome cleaning for clear night vision",
          "Connector and cable inspection",
          "Power supply voltage checks (SMPS/PoE)",
          "Hard-drive health and S.M.A.R.T. diagnostics",
          "Camera angle realignment",
          "Recording retention verification",
        ],
      },
      {
        heading: "How often should you service CCTV?",
        paragraphs: [
          "For most homes and shops, a bi-annual maintenance visit is sufficient. Dusty or coastal locations may benefit from quarterly cleaning to prevent salt and grime buildup on outdoor housings.",
        ],
      },
      {
        heading: "Signs your CCTV needs immediate attention",
        paragraphs: [
          "Fuzzy or foggy footage, cameras going offline, recorder beeps, missing recordings, or condensation inside housings are all warning signs. Call for a service visit rather than waiting for a total failure.",
        ],
      },
    ],
  },
  {
    slug: "cctv-repair-troubleshooting",
    title: "CCTV Repair: Troubleshooting No Video, Offline Cameras, and Recorder Faults",
    excerpt:
      "Common CCTV faults explained — no-video channels, offline cameras, recorder beeps, and damaged cables — and how we diagnose and fix them quickly.",
    serviceId: "cctv-repair",
    category: "CCTV & Security",
    coverImage: "/images/gallery/cctv-camera-tester.png",
    coverAlt: "CCTV camera tester with video and network testing connections",
    publishedAt: "2024-11-24",
    readTime: "5 min read",
    sections: [
      {
        heading: "Common CCTV problems we fix",
        paragraphs: [
          "From a single dead channel to a completely offline recorder, most CCTV faults trace back to a handful of causes: power adapter failure, corroded BNC/RJ45 joints, faulty SMPS units, or failing hard drives.",
        ],
        bullets: [
          "No video on one or more channels",
          "Cameras showing offline in the app",
          "DVR/NVR beeping or error lights",
          "Damaged or chewed cables",
          "Frozen or pixelated footage",
        ],
      },
      {
        heading: "Our diagnostic process",
        paragraphs: [
          "We trace power from the adapter to each camera, test BNC/RJ45 and PoE injector connections, check SMPS voltage output, and inspect pigtails and joints for corrosion. If the recorder is at fault, we attempt firmware recovery or hard-drive replacement before recommending a full unit replacement.",
        ],
      },
      {
        heading: "Repair vs replace: making the right call",
        paragraphs: [
          "Not every fault needs new hardware. A cracked pigtail or blown SMPS can often be repaired in a single visit. Older analog systems with recurring issues may be better upgraded to HD or IP cameras — we'll give you an honest assessment either way.",
        ],
      },
      {
        heading: "What you get after repair",
        paragraphs: [
          "A root-cause diagnosis, restored live and recorded feeds, and tested camera channels before we leave the site.",
        ],
      },
    ],
  },
  {
    slug: "security-camera-upgrades-analog-to-ip",
    title: "Upgrading Your Security Cameras: From Analog to HD and IP Systems",
    excerpt:
      "Thinking of upgrading your old analog CCTV system? Learn how to transition to sharper HD or IP cameras with minimal disruption and reuse existing cabling where possible.",
    serviceId: "security-upgrades",
    category: "CCTV & Security",
    coverImage: "/images/gallery/solar-cctv.jpg",
    coverAlt: "Solar panel powering an outdoor CCTV camera",
    publishedAt: "2024-12-01",
    readTime: "6 min read",
    sections: [
      {
        heading: "Why upgrade an older CCTV system?",
        paragraphs: [
          "Analog systems from 5–10 years ago often record at low resolution, struggle at night, and lack remote viewing. Modern HD and IP cameras deliver sharper images, colour night vision, AI motion detection, and phone alerts — all without rewiring your entire property.",
        ],
      },
      {
        heading: "Evaluating your existing cabling",
        paragraphs: [
          "We inspect your coaxial or Cat6 runs to determine if they can carry HD-over-coax signals or IP data. In many cases, existing cables can be reused, keeping the upgrade cost-effective and minimally disruptive.",
        ],
      },
      {
        heading: "Upgrade options",
        paragraphs: [
          "You can move to higher-resolution cameras, add colour night vision units, expand channel capacity, or increase storage retention days. Solar-powered 4G cameras are also an option for remote plots without grid power.",
        ],
        bullets: [
          "HD-over-coax using existing analog cabling",
          "IP cameras over Cat6 for new installations",
          "Colour night vision and AI-capable units",
          "Expanded channel capacity on DVR/NVR",
          "Longer storage retention",
        ],
      },
      {
        heading: "Minimal disruption, modern clarity",
        paragraphs: [
          "We perform the hardware swap with clean cable management and test every camera before handover. Your upgraded system delivers modern surveillance clarity without tearing down walls.",
        ],
      },
    ],
  },
  {
    slug: "smart-security-solutions-wifi-4g-solar",
    title: "Smart Security Solutions: Wi-Fi, 4G, and Solar Cameras for Remote Sites",
    excerpt:
      "Integrated Wi-Fi and 4G cameras with motion alerts, solar off-grid power, and remote phone monitoring — ideal for plots, farms, and sites without grid electricity.",
    serviceId: "smart-security",
    category: "CCTV & Security",
    coverImage: "/images/gallery/cctv-dusk.jpg",
    coverAlt: "Outdoor CCTV camera mounted under a building eave",
    publishedAt: "2024-12-08",
    readTime: "5 min read",
    sections: [
      {
        heading: "What makes a security system 'smart'?",
        paragraphs: [
          "Smart security combines app-based push alerts, remote phone monitoring, and flexible power options. Instead of relying only on local recording, you get instant notifications when motion is detected at entrances, gates, or sensitive zones.",
        ],
      },
      {
        heading: "Wi-Fi and 4G camera options",
        paragraphs: [
          "Wi-Fi cameras work well where a router is within range. For remote plots, farmland, or construction sites without broadband, 4G cameras use a SIM card to send alerts and footage over the mobile network.",
        ],
      },
      {
        heading: "Solar power for off-grid sites",
        paragraphs: [
          "Solar panels paired with battery storage keep cameras running 24/7 at sites with no grid power. We size the panel and battery for your location's sunlight and camera power draw, so the system stays online even through cloudy days.",
        ],
      },
      {
        heading: "Coordinated backup power",
        paragraphs: [
          "We integrate UPS or inverter backup so cameras stay online during power cuts. Combined with local recording and cloud access, your security never goes dark.",
        ],
        bullets: [
          "App-based push alerts for entrances and gates",
          "4G cameras for sites without broadband",
          "Solar + battery for off-grid locations",
          "UPS/inverter backup during outages",
          "Remote phone monitoring from anywhere",
        ],
      },
    ],
  },
  {
    slug: "electrical-installation-wiring-guide",
    title: "Electrical Installation and Wiring: Safe, Neat Circuits for Homes and Shops",
    excerpt:
      "Complete residential and commercial electrical wiring — distribution boards, MCBs, inverter/UPS backup, and lighting — installed cleanly and load-tested before handover.",
    serviceId: "electrical-installation",
    category: "Electrical",
    coverImage: "/images/gallery/electrical-installations.png",
    coverAlt: "Residential and industrial electrical installations",
    publishedAt: "2024-12-15",
    readTime: "6 min read",
    sections: [
      {
        heading: "What a professional electrical installation includes",
        paragraphs: [
          "From new house wiring to commercial shop fit-outs, we handle distribution board dressing, earthing checks, load balancing, switchboards, inverter/UPS backup, motor starters, and dedicated circuits for heavy appliances.",
        ],
      },
      {
        heading: "Room-by-room wiring considerations",
        paragraphs: [
          "Kitchens need dedicated circuits for geysers and microwaves. Bedrooms and living areas require well-placed switchboards and lighting circuits. Outdoor areas need weatherproof fittings and security flood lighting. We plan each circuit to match the load and usage pattern of the space.",
        ],
      },
      {
        heading: "Safety first: MCBs, earthing, and load balancing",
        paragraphs: [
          "Every installation includes MCB protection, proper earthing continuity, and load balancing across phases. This prevents tripping, reduces fire risk, and protects your appliances from voltage fluctuations.",
        ],
        bullets: [
          "Distribution board dressing and labelling",
          "Earthing checks and continuity testing",
          "Phase load balancing",
          "Inverter/UPS backup circuits",
          "Motor starter and appliance circuits",
          "Indoor, outdoor, and flood lighting",
        ],
      },
      {
        heading: "Handover and labelling",
        paragraphs: [
          "All circuits are load-tested and clearly labelled at the distribution board, so future maintenance or fault-finding is fast and safe.",
        ],
      },
    ],
  },
  {
    slug: "electrical-maintenance-preventive-care",
    title: "Electrical Maintenance: Preventive Care for Safer Power Distribution",
    excerpt:
      "Routine panel inspection, terminal tightening, breaker testing, and preventive servicing to reduce unexpected downtime and keep your electrical system safe.",
    serviceId: "electrical-maintenance",
    category: "Electrical",
    coverImage: "/images/gallery/lt-meter-panels.png",
    coverAlt: "Examples of LT electrical meter panels and meter boxes",
    publishedAt: "2024-12-22",
    readTime: "5 min read",
    sections: [
      {
        heading: "Why electrical maintenance matters",
        paragraphs: [
          "Loose terminals, overheating breakers, and degraded insulation develop slowly — often without obvious warning. Preventive maintenance finds these issues before they cause outages, equipment damage, or fire hazards.",
        ],
      },
      {
        heading: "What we check during maintenance",
        paragraphs: [
          "We inspect distribution boards for overheating or loose lugs, test RCCB/ELCB trip response, verify earthing continuity, and service shop, office, and workshop power lines.",
        ],
        bullets: [
          "Distribution board inspection for heat or loose lugs",
          "RCCB/ELCB trip response testing",
          "Earthing continuity checks",
          "Terminal tightening and contact cleaning",
          "Panel and busbar inspection",
        ],
      },
      {
        heading: "Recommended maintenance frequency",
        paragraphs: [
          "Shops and offices should schedule electrical maintenance annually. Workshops and small industrial sites with heavy machinery may benefit from bi-annual checks due to higher load and vibration.",
        ],
      },
      {
        heading: "Benefits of preventive care",
        paragraphs: [
          "Safer power distribution, fewer unexpected breakdowns, longer equipment life, and peace of mind knowing your electrical system has been professionally checked.",
        ],
      },
    ],
  },
  {
    slug: "electrical-repair-tripping-breakers-short-circuits",
    title: "Electrical Repair: Fixing Tripping Breakers, Voltage Drops, and Short Circuits",
    excerpt:
      "Reliable troubleshooting for tripping breakers, voltage drops, short circuits, and faulty switches — restoring power safely with proper insulation and testing.",
    serviceId: "electrical-repair",
    category: "Electrical",
    coverImage: "/images/gallery/electrical-wiring-diagrams.png",
    coverAlt: "Home and industrial electrical wiring diagrams",
    publishedAt: "2024-12-29",
    readTime: "5 min read",
    sections: [
      {
        heading: "Common electrical faults we repair",
        paragraphs: [
          "Tripping breakers, flickering lights, dead sockets, burning smells, and voltage drops are all signs of underlying faults. We isolate the cause — earth leakage, overloaded circuits, or burnt contacts — and fix it safely.",
        ],
        bullets: [
          "Tripping MCBs and RCCBs",
          "Voltage drops and dim lights",
          "Short circuits and burnt contacts",
          "Faulty switches, sockets, and regulators",
          "Concealed joint failures",
        ],
      },
      {
        heading: "Our repair process",
        paragraphs: [
          "We isolate the faulty circuit, test for earth leakage and overload, replace damaged MCBs, sockets, or regulators, and repair concealed joints with proper insulation. Power is restored only after safety testing confirms the circuit is sound.",
        ],
      },
      {
        heading: "When to call an electrician immediately",
        paragraphs: [
          "Burning smells, sparking switches, frequently tripping breakers, or power loss in part of the building are emergencies. Switch off the main supply and call for repair rather than resetting breakers repeatedly.",
        ],
      },
      {
        heading: "Safety-checked restoration",
        paragraphs: [
          "Every repair ends with insulation resistance testing, load verification, and a safety check so you can restore power with confidence.",
        ],
      },
    ],
  },
  {
    slug: "solar-power-system-installation-rooftop-guide",
    title: "Solar Power System Installation: Rooftop Panels, Inverters, and Battery Backup",
    excerpt:
      "On-grid, off-grid, and hybrid rooftop solar installation — panel mounting, inverter and battery integration, DC/AC protection, and earthing for homes and businesses.",
    serviceId: "solar-installation",
    category: "Solar Power",
    coverImage: "/images/gallery/solar-panel-reference.png",
    coverAlt: "Reference chart comparing solar panel sizes and specifications",
    publishedAt: "2025-01-05",
    readTime: "6 min read",
    sections: [
      {
        heading: "Types of solar power systems",
        paragraphs: [
          "On-grid systems feed excess power to the grid and draw from it when needed. Off-grid systems run independently with battery storage. Hybrid systems combine both — solar panels, battery backup, and grid connection for maximum flexibility.",
        ],
      },
      {
        heading: "Installation process",
        paragraphs: [
          "We mount rooftop solar panels with weatherproof structures, wire the solar inverter and battery bank, install DCDB/ACDB surge protection, and complete earthing. Every connection is tested for safe, efficient generation.",
        ],
        bullets: [
          "Rooftop solar panel mounting",
          "Solar inverter and battery bank wiring",
          "DCDB/ACDB surge protection",
          "Earthing and lightning protection",
          "Voltage and generation checks",
        ],
      },
      {
        heading: "Solar for CCTV and security",
        paragraphs: [
          "Solar power is ideal for running CCTV cameras at remote sites without grid power. We integrate solar CCTV power setups so your security cameras stay online around the clock.",
        ],
      },
      {
        heading: "Maintenance and performance",
        paragraphs: [
          "Panel cleaning, voltage checks, and generation monitoring keep your system performing at its best. We provide a tested inverter and battery backup with every installation.",
        ],
      },
    ],
  },
  {
    slug: "ro-water-purifier-installation-service-guide",
    title: "RO Water Purifier Installation and Service: Clean Water, Every Time",
    excerpt:
      "Domestic and commercial RO purifier installation, filter and membrane replacement, TDS testing, and repair — leak-free fittings with verified water quality output.",
    serviceId: "ro-installation",
    category: "RO & Plumbing",
    coverImage: "/images/gallery/ro-purifier-types.png",
    coverAlt: "Domestic and commercial RO purifier types and filtration stages",
    publishedAt: "2025-01-12",
    readTime: "5 min read",
    sections: [
      {
        heading: "RO installation options",
        paragraphs: [
          "We install wall-mounted and under-sink RO + UV + UF purifiers with inlet and reject piping. Whether it's a compact kitchen unit or a high-capacity commercial system, we match the purifier to your water source and usage.",
        ],
      },
      {
        heading: "Filter and membrane replacement",
        paragraphs: [
          "Sediment, carbon, RO membrane, and mineral cartridges need periodic replacement to maintain water quality. We track replacement schedules and fit genuine cartridges for consistent TDS output.",
        ],
        bullets: [
          "RO + UV + UF purifier installation",
          "Inlet and reject piping",
          "Sediment, carbon, and membrane replacement",
          "Mineral cartridge fitting",
          "Booster pump repair and SMPS checks",
          "TDS water quality testing",
        ],
      },
      {
        heading: "TDS testing and water quality",
        paragraphs: [
          "We test TDS levels before and after installation to confirm the purifier is reducing dissolved solids effectively. If your source water has high TDS, we recommend the right RO capacity for the job.",
        ],
      },
      {
        heading: "Handover standard",
        paragraphs: [
          "Every installation is leak-free, filters are flushed, and TDS output is verified before we consider the job complete.",
        ],
      },
    ],
  },
  {
    slug: "plumbing-works-pipe-fitting-guide",
    title: "Plumbing Works and Pipe Fitting: Leak-Free Water Lines for Homes and Businesses",
    excerpt:
      "Residential and commercial plumbing — CPVC/UPVC/PVC piping, water tank and motor connections, bathroom and kitchen fittings, and leak repairs — pressure-tested before handover.",
    serviceId: "plumbing-works",
    category: "RO & Plumbing",
    coverImage: "/images/gallery/ro-purifier-components.png",
    coverAlt: "RO purifier components with inlet and filter tubing",
    publishedAt: "2025-01-19",
    readTime: "5 min read",
    sections: [
      {
        heading: "Plumbing services we provide",
        paragraphs: [
          "From new water supply and drainage lines to bathroom and kitchen fittings, we handle CPVC, UPVC, and PVC piping, overhead tank connections, booster and borewell motor piping, and float-valve setup.",
        ],
      },
      {
        heading: "Pipe material selection",
        paragraphs: [
          "CPVC is ideal for hot and cold water supply inside buildings. UPVC works well for drainage and vent lines. PVC is economical for general water supply. We select the right material for each application based on pressure, temperature, and budget.",
        ],
        bullets: [
          "CPVC, UPVC, and PVC water supply lines",
          "Drainage and vent piping",
          "Overhead tank and motor connections",
          "Booster and borewell motor piping",
          "Tap, mixer, and flush-tank fittings",
          "Sink and concealed leak repairs",
        ],
      },
      {
        heading: "Leak detection and repair",
        paragraphs: [
          "Hidden leaks waste water and damage walls. We locate concealed and open leaks, repair or replace the affected section, and pressure-test the line to confirm it's leak-free.",
        ],
      },
      {
        heading: "Pressure-tested handover",
        paragraphs: [
          "All plumbing lines are pressure-tested and fixtures are cleanly mounted before handover, so you get reliable water flow without surprises.",
        ],
      },
    ],
  },
];