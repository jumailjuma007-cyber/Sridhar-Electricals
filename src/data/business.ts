export const BUSINESS = {
  name: "Sridhar Electrical Professional Work Shop",
  shortName: "Sridhar Electrical",
  tagline: "Electrical · CCTV · Solar · RO · Plumbing Solutions",
  logoLightPath: "/images/logo-light-512.png",
  logoDarkPath: "/images/logo-dark-512.png",
  logoPath: "/images/logo-light-512.png",
  phoneDisplay: "+91 97868 06778",
  phoneHref: "tel:+919786806778",
  whatsappNumber: "919786806778",
  email: "sridharvasu82@gmail.com",
  emailHref: "mailto:sridharvasu82@gmail.com",
  hours: "Monday – Saturday, 9:30 AM – 6:30 PM",
  serviceNote:
    "Electrical, CCTV, Solar Power, RO Water Purifier & Plumbing installation, maintenance and repair",
} as const;

/**
 * Location & service-area details used for the visible contact block and the
 * LocalBusiness structured data. Leave `street`, `locality` and `postalCode`
 * blank until the verified workshop address is confirmed — the JSON-LD and
 * footer only emit an address when `locality` is present.
 */
export const LOCATION = {
  street: "",
  locality: "",
  region: "",
  postalCode: "",
  country: "India",
  /** Add coordinates once confirmed, e.g. { lat: 9.9252, lng: 78.1198 }. */
  coordinates: null as { lat: number; lng: number } | null,
  /** Nearby towns/localities served, shown as chips on the contact page. */
  serviceAreas: [] as string[],
  /** Public Google Business Profile / Maps link, when available. */
  googleBusinessUrl: "",
};

export function hasStreetAddress(): boolean {
  return Boolean(LOCATION.locality || LOCATION.street);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
