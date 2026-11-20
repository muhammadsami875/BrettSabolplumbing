import Link from "next/link";
import { AlertTriangle, Phone } from "lucide-react";
import { business } from "@/content/business";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostAside, PostMeta, PostRelated, PostSchema, postMetadata } from "@/components/blog/PostParts";

const post = getPost("what-to-do-in-a-plumbing-emergency");
export const metadata = postMetadata(post);

const shutoffs = [
  { t: "Main water shutoff", d: "Where the water line enters the house, usually in the basement on the front wall near the meter. Stops all water." },
  { t: "Toilet shutoff", d: "The small oval handle on the wall or floor behind the toilet. Turn clockwise." },
  { t: "Sink shutoffs", d: "Two valves inside the cabinet under each sink, one for hot and one for cold." },
  { t: "Water heater cold supply", d: "The valve on the cold pipe at the top of the heater. Stops water going into the tank." },
];

const emergencies = [
  {
    id: "burst-pipe",
    t: "A pipe has burst",
    steps: ["Shut off the main water.", "Open a faucet on the lowest floor to drain pressure.", "Switch off power to wet areas only from a dry spot.", "Move valuables and take photos.", "Call."],
    link: { href: "/burst-pipe-repair", l: "Burst pipe repair" },
  },
  {
    id: "toilet",
    t: "A toilet is overflowing",
    steps: ["Turn the shutoff behind the toilet clockwise.", "If it will not turn, lift the tank lid and push the flapper down, then lift the float.", "Do not flush again.", "If other drains are backing up too, the main line is blocked."],
    link: { href: "/toilet-repair", l: "Toilet repair" },
  },
  {
    id: "sewer",
    t: "Sewage is coming up a drain",
    steps: ["Stop all water use: no flushing, showers or laundry.", "Keep children and pets away.", "Do not use chemicals.", "Ask a neighbor if they have the same problem, then call."],
    link: { href: "/sewer-backup", l: "Sewer backups" },
  },
  {
    id: "water-heater",
    t: "The water heater is leaking",
    steps: ["Close the cold supply valve at the top of the heater.", "Gas heater: turn the control knob to off. Electric: switch off its breaker.", "Attach a hose to the drain valve only if you are comfortable doing so.", "Call."],
    link: { href: "/water-heater-repair", l: "Water heater repair" },
  },
  {
    id: "no-heat",
    t: "The boiler stopped in freezing weather",
    steps: ["Check the thermostat and the boiler's power switch.", "Note the pressure gauge reading.", "Do not keep pressing the reset button.", "Open cabinet doors on outside walls and let at-risk faucets drip.", "Call."],
    link: { href: "/boiler-repair", l: "Boiler repair" },
  },
];

const toc = [
  { id: "shutoffs", label: "Know your shutoffs" },
  ...emergencies.map((e) => ({ id: e.id, label: e.t })),
  { id: "gas", label: "If you smell gas" },
  { id: "kit", label: "A five-minute emergency kit" },
  { id: "who-to-call", label: "Who to call, and when" },
  { id: "after", label: "After the emergency" },
];

const faqs: Faq[] = [
  {
    q: "What if my main shutoff will not turn?",
    a: "Old gate valves often seize. Do not force it with a wrench hard enough to break it. Your water supplier can usually shut off water at the curb stop. Once the emergency is over, have the main valve replaced with a quarter-turn ball valve.",
  },
  {
    q: "Should I call my insurance company during the emergency?",
    a: "Stop the water and make the plumbing safe first. Take photos before cleaning up, then contact your insurer. Most policies expect you to prevent further damage.",
  },
  {
    q: "Is emergency plumbing service available on holidays?",
    a: "Yes. Brett Sabol Plumbing offers 24-hour emergency service every day of the year. Call 215.666.3086.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line border-t-[6px] border-t-red bg-white">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <Breadcrumbs
              items={[
                { name: "Plumbing Guides", path: "/blog" },
                { name: "Plumbing Emergency Checklist", path: `/blog/${post.slug}` },
              ]}
            />
            <h1 className="text-display mt-6 max-w-4xl font-black wide text-navy">{post.title}</h1>
            <div className="mt-6">
              <PostMeta post={post} />
            </div>
            <a
              href={business.phone.href}
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-red px-5 py-3 font-display text-lg font-bold text-white hover:bg-red-700"
            >
              <Phone aria-hidden className="size-5" />
              Emergency? Call <span className="tabular">{business.phone.display}</span>
            </a>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Plumbing emergencies are stressful because water moves fast and everything feels urgent at once. The good news is that almost every
              emergency has the same first move: stop the water. Read this once now, find your shutoffs, and you will know exactly what to do if it
              ever happens. It is worth printing and keeping near the basement stairs.
            </p>

            <h2 id="shutoffs">Know your shutoffs before you need them</h2>
            <div className="not-prose grid gap-4 sm:grid-cols-2">
              {shutoffs.map((s) => (
                <div key={s.t} className="rounded-md border border-line p-5">
                  <p className="font-display text-lg font-extrabold text-navy">{s.t}</p>
                  <p className="mt-1.5 text-[0.97rem] text-muted">{s.d}</p>
                </div>
              ))}
            </div>
            <p>
              Try the main shutoff once a year. A valve that has not been turned in a decade may be stiff, and you want to find that out on a calm
              afternoon, not with water pouring through a ceiling.
            </p>

            {emergencies.map((e) => (
              <section key={e.id} aria-labelledby={e.id}>
                <h2 id={e.id}>{e.t}</h2>
                <ol>
                  {e.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p>
                  More detail: <Link href={e.link.href}>{e.link.l}</Link>.
                </p>
                {e.id === "toilet" ? (
                  <figure className="not-prose">
                    <PhotoFrame photo={photos.truckVan} aspect="16 / 9" priority sizes="(min-width: 1024px) 720px, 92vw" />
                    <figcaption className="mt-3 text-sm text-subtle">The number on the van is the same number that answers day and night.</figcaption>
                  </figure>
                ) : null}
              </section>
            ))}

            <h2 id="gas">If you smell gas</h2>
            <div className="not-prose flex gap-4 rounded-md border-2 border-red bg-red-50 p-6">
              <AlertTriangle aria-hidden className="mt-0.5 size-6 shrink-0 text-red" strokeWidth={2.2} />
              <p className="text-ink">
                <strong className="text-navy">Leave the house first.</strong> Do not flip light switches, use the phone inside or try to find the
                leak. From outside, call your gas utility&apos;s emergency line or 911. A plumber comes after the utility has made it safe.
              </p>
            </div>

            <h2 id="kit">A five-minute emergency kit</h2>
            <p>
              Most of what you need in a plumbing emergency is already in the house. Gathering it in one spot near the basement stairs saves precious
              minutes when water is moving:
            </p>
            <ul>
              <li>A flashlight with working batteries, because shutoffs live in dark corners</li>
              <li>A tag on the main shutoff, and a note on the fridge saying where it is</li>
              <li>A flange plunger for toilets and a flat cup plunger for sinks</li>
              <li>A bucket, a stack of old towels and a few large trash bags</li>
              <li>An adjustable wrench, for stiff sink and toilet valves, used gently</li>
              <li>The plumber&apos;s number saved in every phone in the house</li>
            </ul>

            <h2 id="who-to-call">Who to call, and when</h2>
            <p>
              Not every emergency starts with a plumber. Call your <strong>gas utility</strong> or 911 first for a gas smell. Call your{" "}
              <strong>water supplier</strong> if the main shutoff will not close and you need water stopped at the curb, or if the whole street has
              lost water. Call your <strong>sewer authority</strong> if several neighbors have sewage backing up at once. For everything inside the
              house and on your own lines, call the plumber.
            </p>

            <h2 id="after">After the emergency</h2>
            <ul>
              <li>Take photos of the damage and keep any failed part, like a burst supply hose or a split section of pipe.</li>
              <li>Start drying the area quickly. Wet drywall and carpet can grow mold within a couple of days.</li>
              <li>Ask what caused it, so it does not happen again. A frozen pipe needs insulation or rerouting. A sewer backup needs its cause found.</li>
              <li>Replace a stiff or failed main shutoff while you are thinking about it.</li>
            </ul>
            <p>
              Winter is when most emergencies happen. Our guide on <Link href="/blog/how-to-prevent-frozen-pipes">preventing frozen pipes</Link>{" "}
              covers the habits that keep the worst calls from happening at all.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Emergency questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Water where it should not be? Call now."
        text="24-hour emergency service across Bucks County, Montgomery County and Philadelphia. Shut off the water first, then call."
      />
      <PostRelated
        post={post}
        services={[
          { label: "24-Hour Emergency Plumber", href: "/emergency-plumber", blurb: "Day and night, every day of the year." },
          { label: "Burst and Frozen Pipe Repair", href: "/burst-pipe-repair", blurb: "The repair after the water is off." },
          { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "Clearing the main line and finding the cause." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
