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
};

export const blogPosts: BlogPost[] = [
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
  },
  {
    slug: "who-is-responsible-for-the-sewer-lateral",
    title: "Who is responsible for the sewer line between your house and the street?",
    metaTitle: "Who Is Responsible for the Sewer Lateral? | Brett Sabol",
    description:
      "Your sewer lateral, the township main and where one ends. How responsibility usually works in Bucks, Montgomery and Philadelphia, and what to ask first.",
    excerpt: "Your pipe, the township's pipe and where one ends. What usually applies in Bucks, Montgomery and Philadelphia.",
    category: "drains-sewers",
    primaryKeyword: "who is responsible for sewer lateral",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "sewerDig",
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
  },
  {
    slug: "why-is-my-boiler-losing-pressure",
    title: "Why is my boiler losing pressure? Causes and what to do",
    metaTitle: "Why Is My Boiler Losing Pressure? | Brett Sabol Plumbing",
    description:
      "A hot-water boiler that keeps losing pressure usually has a leak, a failed expansion tank or a bad relief valve. How to find the cause and when to call.",
    excerpt: "Leaks, expansion tanks, relief valves and fill valves. How to narrow down the cause from the gauge and the floor.",
    category: "heating",
    primaryKeyword: "boiler losing pressure",
    published: "2026-11-20",
    readMinutes: 7,
    photo: "radiant",
    photoPosition: "40% 60%",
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
