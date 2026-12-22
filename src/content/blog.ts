// Index of blog posts, used by the blog listing, related-post links, the
// sitemap and Article schema. Each post's content and layout lives in its own
// page file under src/app/blog/<slug>/page.tsx.
import type { PhotoKey } from "@/content/photos";

export const blogCategories = [
  { id: "water-heaters", name: "Water heaters", blurb: "Repair, replacement and choosing the next one." },
  { id: "drains-sewers", name: "Drains and sewer lines", blurb: "Clogs, backups and the pipe under the yard." },
  { id: "heating", name: "Boilers and heat", blurb: "Hot-water heat that works quietly all winter." },
  { id: "pipes-leaks", name: "Pipes, leaks and emergencies", blurb: "Frozen pipes, burst lines and what to do first." },
  { id: "commercial", name: "For businesses", blurb: "Backflow, restaurants and building plumbing." },
] as const;

export type BlogCategoryId = (typeof blogCategories)[number]["id"];

export type BlogPost = {
  slug: string;
  /** The H1 and card title. */
  title: string;
  /** Title tag, 60 characters or fewer. */
  metaTitle: string;
  description: string;
  excerpt: string;
  category: BlogCategoryId;
  primaryKeyword: string;
  published: string;
  updated?: string;
  readMinutes: number;
  photo: PhotoKey;
  photoPosition?: string;
  featured?: boolean;
  /** Service and town pages that should link to this guide (see GuidesFor). */
  linkFrom?: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "my-sewer-backs-up-when-it-rains",
    title: "Why does my sewer back up when it rains?",
    metaTitle: "Why Does My Sewer Back Up When It Rains? | Brett Sabol",
    description:
      "A basement drain that only backs up in heavy rain has a different cause than a normal clog. What it means in Bucks County and Philadelphia, and what stops it.",
    excerpt: "Backups that only happen in storms are a clue. What the rain is telling you, and what actually stops it.",
    category: "drains-sewers",
    primaryKeyword: "sewer backs up when it rains",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "yardDig",
    linkFrom: ["/sewer-backup", "/service-areas/bucks-county", "/service-areas/philadelphia"],
  },
  {
    slug: "no-hot-water-what-to-check",
    title: "No hot water? What to check before you call a plumber",
    metaTitle: "No Hot Water? What to Check First | Brett Sabol Plumbing",
    description:
      "No hot water this morning? Safe checks for gas, electric and tankless water heaters, what each symptom means, and when to stop and call a Bucks County plumber.",
    excerpt: "Safe checks for gas, electric and tankless heaters, and the point where you should stop and call.",
    category: "water-heaters",
    primaryKeyword: "no hot water what to check",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "homeWaterHeater",
    linkFrom: ["/water-heater-repair", "/emergency-plumber", "/service-areas/feasterville-trevose"],
  },
  {
    slug: "northeast-philadelphia-rowhome-plumbing",
    title: "Northeast Philadelphia rowhome and twin plumbing: what wears out first",
    metaTitle: "Northeast Philadelphia Rowhome Plumbing Guide | Brett Sabol",
    description:
      "A plumber's guide to Northeast Philadelphia rowhomes and twins: house traps, cast iron stacks, shared walls, old supply pipe and who pays under the street.",
    excerpt: "House traps, cast iron stacks, shared walls and the pipe under the street. What to watch in a Northeast rowhome or twin.",
    category: "pipes-leaks",
    primaryKeyword: "plumber northeast philadelphia rowhome",
    published: "2026-12-22",
    readMinutes: 8,
    photo: "copperValves",
    linkFrom: ["/service-areas/philadelphia", "/residential-plumbing"],
  },
  {
    slug: "boiler-service-visit-what-happens",
    title: "What happens during a boiler service visit, and when to book one",
    metaTitle: "What Happens During a Boiler Service? | Brett Sabol Plumbing",
    description:
      "What a plumber checks during a hot-water boiler service, how often to book it, and what you can do yourself. For homes in Bucks and Montgomery County, PA.",
    excerpt: "What gets checked, how often to book it, and the small jobs you can safely do yourself.",
    category: "heating",
    primaryKeyword: "boiler service Bucks County",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "radiant",
    linkFrom: ["/boiler-repair", "/heating", "/service-areas/huntingdon-valley", "/service-areas/feasterville-trevose"],
  },
  {
    slug: "bellied-sewer-line-signs-and-fixes",
    title: "Bellied sewer line: the signs, and whether it can be fixed without digging",
    metaTitle: "Bellied Sewer Line: Signs and Real Fixes | Brett Sabol",
    description:
      "A bellied sewer line holds water and clogs again and again. How to spot one, why lining does not remove the sag, and how much of the yard really has to be dug.",
    excerpt: "Why a sagging pipe keeps clogging, what lining can and cannot do, and how much yard really has to be dug.",
    category: "drains-sewers",
    primaryKeyword: "bellied sewer line repair",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "sewerDig",
    linkFrom: ["/sewer-line-repair", "/service-areas/montgomery-county"],
  },
  {
    slug: "does-my-older-house-need-repiping",
    title: "Does my older Bucks County house need repiping?",
    metaTitle: "Does My Older House Need Repiping? | Brett Sabol Plumbing",
    description:
      "Low pressure, rusty water or repeat pinhole leaks? How to tell what pipe you have, when a partial repipe is enough, and what the job involves in an older home.",
    excerpt: "How to identify your pipe with a magnet and a coin, and when replacing part of it is enough.",
    category: "pipes-leaks",
    primaryKeyword: "repiping older house Bucks County",
    published: "2026-12-22",
    readMinutes: 8,
    photo: "copperValves",
    linkFrom: ["/leak-detection", "/service-areas/southampton", "/service-areas/langhorne", "/service-areas/bensalem", "/service-areas/abington"],
  },
  {
    slug: "is-hydro-jetting-safe-for-old-pipes",
    title: "Is hydro jetting safe for old pipes?",
    metaTitle: "Is Hydro Jetting Safe for Old Pipes? | Brett Sabol Plumbing",
    description:
      "Hydro jetting is safe for most sound clay, cast iron and PVC sewer lines. When it is not, what to ask first, and how it handles recurring clogs in older homes.",
    excerpt: "Safe for most sound pipe, wrong for some. How to know which you have before anyone brings a jetter.",
    category: "drains-sewers",
    primaryKeyword: "is hydro jetting safe for old pipes",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "crewCleanouts",
    linkFrom: ["/jet-drain-cleaning", "/drain-cleaning", "/service-areas/huntingdon-valley"],
  },
  {
    slug: "why-is-my-toilet-bubbling",
    title: "Why is my toilet bubbling?",
    metaTitle: "Why Is My Toilet Bubbling? 4 Causes | Brett Sabol Plumbing",
    description:
      "A toilet that bubbles when you shower or run the washer usually means a partly blocked main line or vent. A five-minute test to find out which one you have.",
    excerpt: "A five-minute test that tells you whether it is the toilet, the vent or the main line.",
    category: "drains-sewers",
    primaryKeyword: "why is my toilet bubbling",
    published: "2026-12-22",
    readMinutes: 6,
    photo: "toilet",
    linkFrom: ["/toilet-repair", "/drain-cleaning", "/sewer-backup"],
  },
  {
    slug: "restaurant-grease-line-maintenance",
    title: "Restaurant grease line maintenance: a simple plan that prevents backups",
    metaTitle: "Restaurant Grease Line Maintenance Plan | Brett Sabol",
    description:
      "A daily, weekly and yearly grease line plan for restaurants in Bucks County and Philadelphia, with the warning signs that a kitchen drain backup is coming.",
    excerpt: "What to do daily, weekly and yearly so the kitchen drain never closes your dining room.",
    category: "commercial",
    primaryKeyword: "restaurant grease line maintenance",
    published: "2026-12-22",
    readMinutes: 7,
    photo: "restroom",
    linkFrom: ["/restaurant-plumbing", "/commercial"],
  },
  {
    slug: "toilet-leaking-at-the-base",
    title: "Toilet leaking at the base? What it means and how it is fixed",
    metaTitle: "Toilet Leaking at the Base: Causes and Fixes | Brett Sabol",
    description:
      "Water around the bottom of a toilet can be a failed wax ring, a broken flange or simple condensation. How to tell them apart, and why it should not wait.",
    excerpt: "Wax ring, broken flange or just condensation? A paper towel test that sorts it out.",
    category: "pipes-leaks",
    primaryKeyword: "toilet leaking at base",
    published: "2026-12-22",
    readMinutes: 6,
    photo: "toilet",
    linkFrom: ["/toilet-repair", "/service-areas/warminster"],
  },
  {
    slug: "how-long-does-a-water-heater-last",
    title: "How long does a water heater last, and how do you know yours is done?",
    metaTitle: "How Long Does a Water Heater Last? | Brett Sabol Plumbing",
    description:
      "Most tank water heaters last about 8 to 12 years. Learn how to read the age on the label, the warning signs, and when repair stops making sense.",
    excerpt: "How to read the age off the label, the five warning signs, and the point where a repair stops being worth it.",
    category: "water-heaters",
    primaryKeyword: "how long does a water heater last",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "homeWaterHeater",
    featured: true,
    linkFrom: ["/water-heater-repair", "/heating"],
  },
  {
    slug: "tank-or-tankless-water-heater",
    title: "Tank or tankless water heater: which one fits your home?",
    metaTitle: "Tank or Tankless Water Heater: Which Fits? | Brett Sabol",
    description:
      "Tank or tankless? A Bucks County plumber compares hot water supply, upfront cost, space, gas line needs and winter sizing so you can choose with confidence.",
    excerpt: "Hot water supply, cost, space, gas lines and winter sizing, compared plainly so you can choose without the sales pitch.",
    category: "water-heaters",
    primaryKeyword: "tank or tankless water heater",
    published: "2026-11-20",
    readMinutes: 8,
    photo: "heaterRoom",
    linkFrom: ["/tankless-water-heaters"],
  },
  {
    slug: "why-does-my-drain-keep-clogging",
    title: "Why does my drain keep clogging? Six causes and the real fixes",
    metaTitle: "Why Does My Drain Keep Clogging? 6 Causes | Brett Sabol",
    description:
      "A drain that clogs again and again has a reason. Six common causes of repeat clogs, how to tell which one you have, and the fix that actually lasts.",
    excerpt: "Repeat clogs are a symptom. Here are the six usual causes, how to tell them apart, and what fixes each for good.",
    category: "drains-sewers",
    primaryKeyword: "why does my drain keep clogging",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "crewCleanouts",
    linkFrom: ["/drain-cleaning", "/jet-drain-cleaning"],
  },
  {
    slug: "who-is-responsible-for-the-sewer-lateral",
    title: "Who is responsible for the sewer line under the street?",
    metaTitle: "Who Pays for the Sewer Line Under the Street? | Brett Sabol",
    description:
      "In Philadelphia the owner is responsible for the sewer line all the way to the city main, even under the street. How it works there, in Bucks and Montgomery.",
    excerpt: "Your pipe, the township's pipe and where one ends. What usually applies in Bucks, Montgomery and Philadelphia.",
    category: "drains-sewers",
    primaryKeyword: "who is responsible for sewer lateral",
    published: "2026-11-20",
    updated: "2026-12-22",
    readMinutes: 7,
    photo: "sewerDig",
    linkFrom: ["/sewer-line-repair", "/sewer-backup", "/service-areas/philadelphia", "/service-areas/montgomery-county", "/water-line-replacement"],
  },
  {
    slug: "how-to-prevent-frozen-pipes",
    title: "How to keep pipes from freezing in a Pennsylvania winter",
    metaTitle: "How to Prevent Frozen Pipes in Winter | Brett Sabol Plumbing",
    description:
      "Practical ways to keep pipes from freezing in Bucks County and Philadelphia winters, what to do if one freezes, and how to thaw it safely without a torch.",
    excerpt: "Where pipes freeze, the habits that prevent it, and how to thaw one safely if a cold snap gets ahead of you.",
    category: "pipes-leaks",
    primaryKeyword: "how to prevent frozen pipes",
    published: "2026-11-20",
    readMinutes: 8,
    photo: "sewerSnow",
    linkFrom: ["/burst-pipe-repair", "/service-areas/bucks-county"],
  },
  {
    slug: "what-to-do-in-a-plumbing-emergency",
    title: "What to do in a plumbing emergency before the plumber arrives",
    metaTitle: "What to Do in a Plumbing Emergency | Brett Sabol Plumbing",
    description:
      "Burst pipe, overflowing toilet, sewer backup or a leaking water heater. A calm, step-by-step checklist for the first minutes of a plumbing emergency.",
    excerpt: "A calm checklist for the first ten minutes, by emergency, with the shutoffs every household should know.",
    category: "pipes-leaks",
    primaryKeyword: "what to do in a plumbing emergency",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "truckVan",
    linkFrom: ["/emergency-plumber"],
  },
  {
    slug: "backflow-testing-requirements",
    title: "Backflow testing in Pennsylvania: who needs it and how often",
    metaTitle: "Backflow Testing Requirements in Pennsylvania | Brett Sabol",
    description:
      "Who needs backflow testing in Pennsylvania, how often devices are tested, what happens during a test, and what to do when your water supplier sends a notice.",
    excerpt: "Who needs a test, how often, what happens on test day, and what to do with that letter from your water supplier.",
    category: "commercial",
    primaryKeyword: "backflow testing requirements Pennsylvania",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "kenworth",
    photoPosition: "50% 62%",
    linkFrom: ["/backflow-testing", "/restaurant-plumbing", "/commercial"],
  },
  {
    slug: "why-is-my-boiler-losing-pressure",
    title: "Boiler losing pressure or reading low? Causes and what to do",
    metaTitle: "Boiler Losing Pressure or Reading Low? | Brett Sabol",
    description:
      "Boiler gauge low, at zero or dropping every week? What normal psi looks like, the five usual causes, how to top it up safely and when to call a plumber.",
    excerpt: "Leaks, expansion tanks, relief valves and fill valves. How to narrow down the cause from the gauge and the floor.",
    category: "heating",
    primaryKeyword: "boiler losing pressure",
    published: "2026-11-20",
    updated: "2026-12-22",
    readMinutes: 7,
    photo: "radiant",
    photoPosition: "40% 60%",
    linkFrom: ["/boiler-repair", "/radiant-heating", "/heating", "/service-areas/levittown"],
  },
];

export function getPost(slug: string) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function categoryName(id: BlogCategoryId) {
  return blogCategories.find((c) => c.id === id)?.name ?? id;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Guides that a service or town page should point readers to. */
export function guidesFor(path: string) {
  return blogPosts.filter((p) => p.linkFrom?.includes(path));
}
