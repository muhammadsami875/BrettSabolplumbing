// Site structure. Every href here must resolve to a real page (checked by scripts/qa.mjs).
import { blogPosts } from "./blog";

export type NavLink = { label: string; href: string; blurb?: string };

export const serviceLinks: NavLink[] = [
  {
    label: "Residential Plumbing",
    href: "/residential-plumbing",
    blurb: "Leaks, repairs, fixtures, toilets and water heaters for your home.",
  },
  {
    label: "Commercial Plumbing",
    href: "/commercial",
    blurb: "Light commercial plumbing for offices, retail and multi-unit buildings.",
  },
  {
    label: "Jet Drain Cleaning",
    href: "/jet-drain-cleaning",
    blurb: "High-pressure water jetting for grease, roots and stubborn clogs.",
  },
  {
    label: "Sewer Line Repair",
    href: "/sewer-line-repair",
    blurb: "Digging, pipe replacement and putting the yard and sidewalk back.",
  },
  {
    label: "Heating",
    href: "/heating",
    blurb: "Hot-water boilers, radiant heat piping and water heaters.",
  },
  {
    label: "Backflow Testing",
    href: "/backflow-testing",
    blurb: "Certified backflow testing and preventer repair.",
  },
];

export const mainNav: NavLink[] = [
  { label: "Residential", href: "/residential-plumbing" },
  { label: "Commercial", href: "/commercial" },
  { label: "Jet Drain", href: "/jet-drain-cleaning" },
  { label: "Heating", href: "/heating" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Gallery", href: "/gallery" },
];

export const companyLinks: NavLink[] = [
  { label: "About Brett", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Project Gallery", href: "/gallery" },
  { label: "Plumbing Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const areaLinks: NavLink[] = [
  { label: "Bucks County", href: "/service-areas/bucks-county" },
  { label: "Montgomery County", href: "/service-areas/montgomery-county" },
  { label: "Philadelphia", href: "/service-areas/philadelphia" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

/**
 * Focused service pages. Each one belongs to a main service page (its hub),
 * which links down to it, and it links back up through its breadcrumb.
 */
export type SpokeLink = NavLink & { blurb: string; hub: string; group: string };

export const spokeGroups = ["Repairs and emergencies", "Drains, sewer and water lines", "Water heaters and heat", "Commercial"] as const;

export const spokeLinks: SpokeLink[] = [
  {
    label: "24-Hour Emergency Plumber",
    href: "/emergency-plumber",
    blurb: "Burst pipes, sewer backups and no heat, any hour.",
    hub: "/residential-plumbing",
    group: "Repairs and emergencies",
  },
  {
    label: "Burst and Frozen Pipe Repair",
    href: "/burst-pipe-repair",
    blurb: "Stop the water, then repair the pipe properly.",
    hub: "/residential-plumbing",
    group: "Repairs and emergencies",
  },
  {
    label: "Leak Detection",
    href: "/leak-detection",
    blurb: "Hidden leaks in walls, ceilings, slabs and yards.",
    hub: "/residential-plumbing",
    group: "Repairs and emergencies",
  },
  {
    label: "Toilet Repair and Installation",
    href: "/toilet-repair",
    blurb: "Running, rocking, leaking or new toilets.",
    hub: "/residential-plumbing",
    group: "Repairs and emergencies",
  },
  {
    label: "Clogged Drain Cleaning",
    href: "/drain-cleaning",
    blurb: "Kitchen, bath, laundry and floor drains.",
    hub: "/jet-drain-cleaning",
    group: "Drains, sewer and water lines",
  },
  {
    label: "Sewer Backup Service",
    href: "/sewer-backup",
    blurb: "Water coming up the basement floor drain.",
    hub: "/sewer-line-repair",
    group: "Drains, sewer and water lines",
  },
  {
    label: "Water Line Repair and Replacement",
    href: "/water-line-replacement",
    blurb: "The buried line from the street to your house.",
    hub: "/sewer-line-repair",
    group: "Drains, sewer and water lines",
  },
  {
    label: "Water Heater Repair and Replacement",
    href: "/water-heater-repair",
    blurb: "Tank heaters that leak, rumble or run cold.",
    hub: "/heating",
    group: "Water heaters and heat",
  },
  {
    label: "Tankless Water Heaters",
    href: "/tankless-water-heaters",
    blurb: "On-demand hot water, installed and serviced.",
    hub: "/heating",
    group: "Water heaters and heat",
  },
  {
    label: "Boiler Repair",
    href: "/boiler-repair",
    blurb: "Hot-water boilers that lose pressure or quit.",
    hub: "/heating",
    group: "Water heaters and heat",
  },
  {
    label: "Radiant Heating",
    href: "/radiant-heating",
    blurb: "Radiant floor and hydronic heat repair.",
    hub: "/heating",
    group: "Water heaters and heat",
  },
  {
    label: "Restaurant Plumbing",
    href: "/restaurant-plumbing",
    blurb: "Grease lines, restrooms, hot water and backflow.",
    hub: "/commercial",
    group: "Commercial",
  },
];

/** Town pages, each filed under its county. */
export type TownLink = { name: string; href: string; county: "bucks-county" | "montgomery-county" | "philadelphia" };

export const townLinks: TownLink[] = [
  { name: "Feasterville-Trevose", href: "/service-areas/feasterville-trevose", county: "bucks-county" },
  { name: "Bensalem", href: "/service-areas/bensalem", county: "bucks-county" },
  { name: "Southampton", href: "/service-areas/southampton", county: "bucks-county" },
  { name: "Langhorne", href: "/service-areas/langhorne", county: "bucks-county" },
  { name: "Levittown", href: "/service-areas/levittown", county: "bucks-county" },
  { name: "Warminster", href: "/service-areas/warminster", county: "bucks-county" },
  { name: "Huntingdon Valley", href: "/service-areas/huntingdon-valley", county: "montgomery-county" },
  { name: "Abington", href: "/service-areas/abington", county: "montgomery-county" },
];

/** The page for a town name, if it has one. */
export function townHref(name: string) {
  return townLinks.find((t) => t.name === name)?.href;
}

export const allRoutes = [
  "/",
  "/about",
  "/residential-plumbing",
  "/commercial",
  "/jet-drain-cleaning",
  "/sewer-line-repair",
  "/heating",
  "/backflow-testing",
  "/service-areas",
  "/service-areas/bucks-county",
  "/service-areas/montgomery-county",
  "/service-areas/philadelphia",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/blog",
  ...spokeLinks.map((s) => s.href),
  ...townLinks.map((t) => t.href),
  ...blogPosts.map((p) => `/blog/${p.slug}`),
];
