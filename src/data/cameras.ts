export type CameraId =
  | "dome"
  | "bullet"
  | "ptz"
  | "turret"
  | "fisheye"
  | "box"
  | "wifi"
  | "ip"
  | "analog"
  | "solar"
  | "thermal"
  | "ai";

export interface CameraSpec {
  id: CameraId;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  bestFor: string;
  nightVision: string;
  mounting: string;
  connectivity: string;
  protection: string;
  highlights: string[];
}

export const CAMERA_CATEGORIES: CameraSpec[] = [
  {
    id: "dome",
    name: "Dome Camera",
    shortName: "Dome",
    category: "Indoor / Vandal-Resistant",
    tagline: "Discreet ceiling-mounted coverage with smoked protective dome.",
    bestFor: "Shops, corridors, lobbies, offices and reception areas",
    nightVision: "Infrared LEDs, typically 15 m – 30 m (model dependent)",
    mounting: "Ceiling or wall mount with vandal-resistant dome cover",
    connectivity: "PoE / IP Network or HD Coaxial",
    protection: "Tamper-resistant housing",
    highlights: ["Wide-angle indoor coverage", "Discreet low-profile form", "Protected internal gimbal"],
  },
  {
    id: "bullet",
    name: "Bullet Camera",
    shortName: "Bullet",
    category: "Outdoor Perimeter",
    tagline: "Long-range directional surveillance with weatherproof sunshield.",
    bestFor: "Driveways, gates, boundary walls and building exteriors",
    nightVision: "High-power IR array, typically 30 m – 60 m",
    mounting: "Wall or pole bracket with 3-axis adjustable arm",
    connectivity: "PoE / IP Network or Analog HD",
    protection: "Weather-sealed outdoor housing",
    highlights: ["Visible deterrence", "Integrated rain & sun hood", "Focused long-range optics"],
  },
  {
    id: "ptz",
    name: "PTZ Camera",
    shortName: "PTZ",
    category: "Pan-Tilt-Zoom",
    tagline: "Motorized 360° pan, tilt and optical zoom for expansive sites.",
    bestFor: "Large yards, car parks, warehouses and commercial compounds",
    nightVision: "Long-range IR & optical zoom tracking",
    mounting: "Pendant, pole or corner wall arm bracket",
    connectivity: "IP Network / PoE+ or RS-485 control",
    protection: "Heavy-duty weatherproof turret",
    highlights: ["360° continuous pan", "Remote zoom & presets", "Ideal for active monitoring"],
  },
  {
    id: "turret",
    name: "Turret Camera",
    shortName: "Turret",
    category: "Eyeball / Zero-Glare",
    tagline: "Compact ball-and-socket aim with zero IR reflection glare.",
    bestFor: "Homes, retail counters, porches and covered outdoor areas",
    nightVision: "IR or full-colour night vision (model dependent)",
    mounting: "Ceiling or wall; flexible eyeball rotation",
    connectivity: "PoE / IP Network or HD Coaxial",
    protection: "Compact sealed housing",
    highlights: ["No dome IR reflection", "Easy angle adjustment", "Clean modern aesthetic"],
  },
  {
    id: "fisheye",
    name: "Fisheye Camera",
    shortName: "Fisheye",
    category: "360° Panoramic",
    tagline: "Single-sensor 180°/360° panoramic view eliminating blind spots.",
    bestFor: "Open halls, retail floors, classrooms and wide rooms",
    nightVision: "360° distributed IR illumination (model dependent)",
    mounting: "Flush or surface ceiling mount",
    connectivity: "IP Network / PoE with de-warping",
    protection: "Low-profile indoor/outdoor dome",
    highlights: ["Panoramic room coverage", "Reduces total camera count", "Digital de-warp views"],
  },
  {
    id: "box",
    name: "Box Camera",
    shortName: "Box",
    category: "Industrial / Custom Lens",
    tagline: "Modular body supporting interchangeable C/CS-mount lenses.",
    bestFor: "Industrial lines, cash counters, gates and controlled sites",
    nightVision: "Depends on selected lens & external IR illuminator",
    mounting: "Wall/ceiling bracket or environmental enclosure",
    connectivity: "IP Network / BNC / Audio & Alarm I/O",
    protection: "Optional weatherproof enclosure",
    highlights: ["Interchangeable optics", "Precision focus control", "Industrial I/O ports"],
  },
  {
    id: "wifi",
    name: "Wi-Fi Camera",
    shortName: "Wi-Fi",
    category: "Wireless Smart",
    tagline: "Dual-antenna wireless connectivity for quick clean installs.",
    bestFor: "Homes, small shops and offices without network cabling",
    nightVision: "Smart IR & optional spotlight night view",
    mounting: "Wall, shelf or ceiling; mains power adapter required",
    connectivity: "Dual-band Wi-Fi + mobile app viewing",
    protection: "Indoor or outdoor rated models",
    highlights: ["Minimal cabling required", "Direct mobile alerts", "On-board SD card slot"],
  },
  {
    id: "ip",
    name: "IP Network Camera",
    shortName: "IP Network",
    category: "Digital PoE",
    tagline: "Single-cable PoE digital video with crisp high-resolution clarity.",
    bestFor: "Modern homes, offices and scalable multi-camera networks",
    nightVision: "Digital WDR + smart IR illumination",
    mounting: "Cat6 PoE cable to NVR or PoE switch",
    connectivity: "Gigabit/Fast Ethernet PoE (IEEE 802.3af)",
    protection: "Weather-rated metal housing",
    highlights: ["Power & data on one cable", "NVR & remote app ready", "Scalable architecture"],
  },
  {
    id: "analog",
    name: "Analog HD Camera",
    shortName: "Analog HD",
    category: "HD Over Coax",
    tagline: "Cost-effective HD upgrades reusing compatible coaxial runs.",
    bestFor: "Upgrading existing DVR sites without full cable replacement",
    nightVision: "Standard IR LEDs (model dependent)",
    mounting: "Existing coaxial camera positions",
    connectivity: "BNC Coaxial (CVI / TVI / AHD) + 12V DC",
    protection: "Indoor or outdoor housing",
    highlights: ["Reuses existing coax", "Reliable zero-latency feed", "Budget-friendly upgrade"],
  },
  {
    id: "solar",
    name: "Solar CCTV Camera",
    shortName: "Solar",
    category: "Off-Grid / 4G",
    tagline: "Integrated solar panel and battery pack for remote locations.",
    bestFor: "Farms, plots, construction sites and areas without mains power",
    nightVision: "Low-power motion-triggered IR / spotlight",
    mounting: "Outdoor pole or wall with sun-facing panel tilt",
    connectivity: "4G LTE SIM / Wi-Fi + solar battery storage",
    protection: "All-weather IP-rated outdoor kit",
    highlights: ["Zero mains power needed", "Adjustable solar array", "Remote mobile access"],
  },
  {
    id: "thermal",
    name: "Thermal Camera",
    shortName: "Thermal",
    category: "Heat & Perimeter",
    tagline: "Detects heat signatures in total darkness, smoke or foliage.",
    bestFor: "Perimeter fences, electrical panels and industrial heat checks",
    nightVision: "Thermal infrared imaging (no visible light required)",
    mounting: "Heavy-duty wall, pole or specialist bracket",
    connectivity: "IP Network / PoE with temperature alarms",
    protection: "Ruggedized finned heat-sink chassis",
    highlights: ["Works in zero light", "Early heat-anomaly alerts", "Dual-spectrum capability"],
  },
  {
    id: "ai",
    name: "AI Smart Camera",
    shortName: "AI Smart",
    category: "Edge Analytics",
    tagline: "On-device person and vehicle detection to cut false alarms.",
    bestFor: "Entrances, storefronts and sites needing smart event alerts",
    nightVision: "Low-light colour sensor + adaptive IR",
    mounting: "Wall, pole or ceiling with network link",
    connectivity: "PoE / IP Network with smart NVR integration",
    protection: "Precision-vented smart chassis",
    highlights: ["Human & vehicle filtering", "Line-crossing alerts", "Reduced false notifications"],
  },
];
