export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  service: string;
  /** Optional short source label, e.g. "Google review". */
  source?: string;
}

/**
 * Real, permission-cleared customer feedback only. The testimonials section
 * stays hidden while this list is empty — do not add invented reviews.
 */
export const TESTIMONIALS: Testimonial[] = [];
