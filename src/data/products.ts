import { CameraId } from "./cameras";

export interface ProductItem {
  id: string;
  name: string;
  category:
    | "CCTV Cameras"
    | "Recorders & Storage"
    | "Electrical & Power"
    | "Solar & RO Systems"
    | "Accessories";
  cameraModelId?: CameraId;
  summary: string;
  sampleSpecs: { label: string; value: string }[];
  pricingNote: string;
  isSample: boolean;
}

/**
 * Editable Product Catalogue:
 * Sample entries are clearly marked for replacement with verified inventory models and pricing.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-bullet-outdoor",
    name: "Outdoor Weatherproof Bullet Camera",
    category: "CCTV Cameras",
    cameraModelId: "bullet",
    summary: "Directional outdoor camera suited for gates, driveways and perimeter walls.",
    sampleSpecs: [
      { label: "Form Factor", value: "Bullet (Outdoor)" },
      { label: "Night Vision", value: "Sample spec — confirm IR range at survey" },
      { label: "Connectivity", value: "IP PoE / HD Coax options" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-dome-indoor",
    name: "Vandal-Resistant Indoor Dome Camera",
    category: "CCTV Cameras",
    cameraModelId: "dome",
    summary: "Compact ceiling-mounted dome for shops, offices, lobbies and corridors.",
    sampleSpecs: [
      { label: "Form Factor", value: "Dome (Ceiling / Wall)" },
      { label: "Lens", value: "Wide-angle fixed / varifocal options" },
      { label: "Housing", value: "Protective smoked dome" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-ptz-zoom",
    name: "Motorized Pan-Tilt-Zoom (PTZ) Camera",
    category: "CCTV Cameras",
    cameraModelId: "ptz",
    summary: "360° pan and optical zoom coverage for large yards, parking and warehouses.",
    sampleSpecs: [
      { label: "Form Factor", value: "PTZ Pendant / Wall" },
      { label: "Movement", value: "Motorized Pan, Tilt & Optical Zoom" },
      { label: "Control", value: "NVR / Mobile App Presets" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-turret-color",
    name: "Eyeball Turret Security Camera",
    category: "CCTV Cameras",
    cameraModelId: "turret",
    summary: "Zero-glare eyeball design for homes, porches and retail counters.",
    sampleSpecs: [
      { label: "Form Factor", value: "Turret / Eyeball" },
      { label: "Night Mode", value: "IR / Colour night options" },
      { label: "Adjustment", value: "3-axis ball mount" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-solar-4g",
    name: "Solar Off-Grid 4G CCTV Kit",
    category: "CCTV Cameras",
    cameraModelId: "solar",
    summary: "Solar-powered wireless camera for farms, open plots and remote sites.",
    sampleSpecs: [
      { label: "Power", value: "Integrated Solar Panel + Battery" },
      { label: "Network", value: "4G SIM / Wi-Fi (site dependent)" },
      { label: "Mounting", value: "Outdoor Pole / Wall Bracket" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-nvr-recorder",
    name: "Multi-Channel NVR / DVR Recorder + Surveillance HDD",
    category: "Recorders & Storage",
    summary: "4, 8, 16 or 32-channel recorder paired with continuous-duty surveillance storage.",
    sampleSpecs: [
      { label: "Channels", value: "4 / 8 / 16 / 32 Channel options" },
      { label: "Compression", value: "H.265 / H.264" },
      { label: "Storage", value: "Sized to required retention days" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact capacity & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-poe-switch",
    name: "PoE Network Switch & Rack Enclosure",
    category: "Electrical & Power",
    summary: "Clean single-cable power and data delivery for IP camera networks with surge protection.",
    sampleSpecs: [
      { label: "Ports", value: "4 / 8 / 16 PoE Ports + Uplink" },
      { label: "Protection", value: "Surge & short-circuit protection" },
      { label: "Mounting", value: "Wall-mount metal rack option" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-db-mcb",
    name: "Distribution Board, MCB & Surge Protection Kit",
    category: "Electrical & Power",
    summary: "Organized circuit protection and dedicated backup power wiring for homes and shops.",
    sampleSpecs: [
      { label: "Application", value: "Residential & Commercial DBs" },
      { label: "Safety", value: "MCB + RCCB/ELCB protection" },
      { label: "Installation", value: "Labelled & load-tested" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact rating & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-conduit-cable",
    name: "Armoured / Conduit Cabling & Weatherproof Junctions",
    category: "Accessories",
    summary: "Cat6, 3+1 coaxial, PVC/GI conduits and IP-rated boxes for neat, durable runs.",
    sampleSpecs: [
      { label: "Cable Types", value: "Cat6 / 3+1 Coax / FRLS Electrical" },
      { label: "Protection", value: "UV-resistant outdoor conduit" },
      { label: "Termination", value: "Crimped RJ45 / BNC + PVC boxes" },
      { label: "Pricing", value: "Quoted per metre at survey" },
    ],
    pricingNote: "Sample catalogue entry — cable length measured on site.",
    isSample: true,
  },
  {
    id: "prod-solar-rooftop",
    name: "Rooftop Solar Power System & Inverter Kit",
    category: "Solar & RO Systems",
    summary: "Complete solar panel array, solar inverter, battery bank & DC/AC surge protection.",
    sampleSpecs: [
      { label: "System Type", value: "On-Grid / Off-Grid / Hybrid options" },
      { label: "Protection", value: "DCDB + ACDB + Earthing" },
      { label: "Mounting", value: "Hot-dip galvanized roof structure" },
      { label: "Pricing", value: "Quoted after roof & load survey" },
    ],
    pricingNote: "Sample catalogue entry — kW capacity & quote confirmed after site survey.",
    isSample: true,
  },
  {
    id: "prod-ro-purifier",
    name: "RO + UV + UF Water Purifier & Filter Kit",
    category: "Solar & RO Systems",
    summary: "Domestic and commercial RO water purifier systems with sediment, carbon & membrane service.",
    sampleSpecs: [
      { label: "Purification", value: "RO + UV + UF + TDS Control" },
      { label: "Service", value: "Installation & periodic filter change" },
      { label: "Piping", value: "Inlet valve & reject drain line" },
      { label: "Pricing", value: "Request quotation" },
    ],
    pricingNote: "Sample catalogue entry — exact model & filter kit confirmed on request.",
    isSample: true,
  },
];
