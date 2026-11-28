/* =====================================================================
   SAWARIYA HOME DECOR – EDIT YOUR BUSINESS DETAILS HERE
   Everything on the website (contact info, services, projects) comes
   from this file. Photos live in /public/images.
   ===================================================================== */

export const SITE = {
  name: "Sawariya Home Decor",
  url: "https://www.sawariyahomedecor.in",
  whatsapp: "919999999999", // TODO: country code + number, digits only (91 = India)
  phone: "+91 99999 99999", // TODO
  email: "info@sawariyahomedecor.in", // TODO
  address: "Hatwas, Pipariya, Madhya Pradesh 461775", // TODO: add shop no. / landmark if any; confirm PIN
  city: "Pipariya",
  district: "Narmadapuram",
  state: "Madhya Pradesh",
  postalCode: "461775",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM", // TODO
  instagram: "https://instagram.com/", // TODO
  facebook: "https://facebook.com/", // TODO
  // Search text used for the map and "Get Directions". For an exact pin, open your shop in
  // Google Maps → Share → Embed a map, and paste ONLY the src="..." link into mapEmbed below.
  mapQuery: "Hatwas, Pipariya, Madhya Pradesh",
  mapEmbed: "",
};

export const mapEmbedSrc = () =>
  SITE.mapEmbed || `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;
export const directionsHref = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;

export type Service = { name: string; img: string; text: string };

export const SERVICES: Service[] = [
  { name: "False Ceiling", img: "ceiling-3.jpg", text: "Gypsum, POP and PVC ceilings with cove lighting, profile lights and modern designs." },
  { name: "TV Unit & TV Wall", img: "tv-1.jpg", text: "Custom TV cabinets and back panels with storage, display shelves and LED lighting." },
  { name: "Modular Kitchen", img: "kitchen-1.jpg", text: "L-shape, U-shape and parallel kitchens with soft-close hardware and tall units." },
  { name: "Wardrobes", img: "wardrobe-2.jpg", text: "Sliding and hinged wardrobes and walk-in closets in laminate, acrylic or PU finish." },
  { name: "Wall Panelling", img: "panel-2.jpg", text: "Fluted, PVC, WPC and charcoal panels, plus wallpaper for feature walls." },
  { name: "Bedroom Interiors", img: "bedroom-1.jpg", text: "Beds with storage, back panels, side tables and dressers, designed as one set." },
  { name: "Curtains & Blinds", img: "curtain-1.jpg", text: "Made-to-measure curtains, sheers, roller, zebra and Roman blinds, fitted on site." },
  { name: "Complete Home Interior", img: "living-2.jpg", text: "Full 1/2/3 BHK interiors handled end-to-end, from design to final handover." },
];

export const PROJECT_FILTERS = {
  all: "All",
  ceiling: "False Ceiling",
  tv: "TV Units",
  kitchen: "Kitchens",
  wardrobe: "Wardrobes",
  bedroom: "Bedrooms",
  living: "Living Rooms",
} as const;

export type ProjectCategory = Exclude<keyof typeof PROJECT_FILTERS, "all">;
export type Project = { img: string; title: string; cat: ProjectCategory };

// Replace these with photos of YOUR completed work as soon as you have them.
export const PROJECTS: Project[] = [
  { img: "hero-living.jpg", title: "TV Wall with Fluted Panels", cat: "tv" },
  { img: "hero-ceiling.jpg", title: "Living Room Ceiling with Cove Light", cat: "ceiling" },
  { img: "tv-1.jpg", title: "TV Unit with Display Niches", cat: "tv" },
  { img: "kitchen-2.jpg", title: "Modern Kitchen with Island", cat: "kitchen" },
  { img: "wardrobe-1.jpg", title: "Walk-in Wardrobe", cat: "wardrobe" },
  { img: "ceiling-3.jpg", title: "Coffered Gypsum Ceiling", cat: "ceiling" },
  { img: "bedroom-2.jpg", title: "Master Bedroom", cat: "bedroom" },
  { img: "tv-3.jpg", title: "Panelled Media Wall", cat: "tv" },
  { img: "kitchen-3.jpg", title: "Wooden Finish Kitchen", cat: "kitchen" },
  { img: "living-1.jpg", title: "Living Room Interior", cat: "living" },
  { img: "hero-bedroom.jpg", title: "Bedroom with Back Panel", cat: "bedroom" },
  { img: "ceiling-2.jpg", title: "Curved Gypsum Ceiling", cat: "ceiling" },
  { img: "wardrobe-2.jpg", title: "Wardrobe with Profile Lighting", cat: "wardrobe" },
  { img: "kitchen-1.jpg", title: "Two-tone Modular Kitchen", cat: "kitchen" },
  { img: "curtain-2.jpg", title: "Living Room Curtains", cat: "living" },
  { img: "living-3.jpg", title: "Lounge Corner", cat: "living" },
  { img: "bedroom-1.jpg", title: "Guest Bedroom", cat: "bedroom" },
  { img: "living-2.jpg", title: "Living & Dining", cat: "living" },
];

export const HERO_SLIDES = [
  { img: "hero-living.jpg", alt: "TV wall with fluted wooden panels", position: "center" },
  { img: "hero-ceiling.jpg", alt: "Living room false ceiling with cove lighting", position: "center 30%" },
  { img: "hero-bedroom.jpg", alt: "Modern bedroom interior", position: "center" },
];

export const PROPERTY_TYPES = ["Flat / Apartment", "Independent House / Villa", "Office / Shop", "Other"];

export const img = (file: string) => `/images/${file}`;
export const telHref = () => "tel:" + SITE.phone.replace(/[^\d+]/g, "");
export const waHref = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
