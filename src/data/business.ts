export const BUSINESS = {
  name: "Sridhar Electrical Professional Work Shop",
  shortName: "Sridhar Electrical",
  tagline: "Electrical · CCTV · Solar · RO · Plumbing Solutions",
  logoLightPath: "/images/logo-light.svg",
  logoDarkPath: "/images/logo-dark.svg",
  logoPath: "/images/logo-light.svg",
  phoneDisplay: "+91 97868 06778",
  phoneHref: "tel:+919786806778",
  whatsappNumber: "919786806778",
  email: "sridharvasu82@gmail.com",
  emailHref: "mailto:sridharvasu82@gmail.com",
  hours: "Monday – Saturday, 9:30 AM – 6:30 PM",
  serviceNote:
    "Electrical, CCTV, Solar Power, RO Water Purifier & Plumbing installation, maintenance and repair",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
