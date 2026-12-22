import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Phone } from "lucide-react";
import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { LinkIndex } from "@/components/sections/Lists";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/emergency-plumber";
const DESCRIPTION =
  "Burst pipe, sewer backup or no heat? Call 215.666.3086 for 24-hour emergency plumbing from Master Plumber Brett Sabol in Bucks, Montgomery and Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "24 Hour Emergency Plumber in Bucks County | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const firstMoves = [
  {
    t: "Shut off the main water",
    d: "Usually in the basement on the wall facing the street, near the meter. Round handle: turn clockwise. Lever: a quarter turn so it sits across the pipe.",
  },
  {
    t: "Stay clear of wet electrics",
    d: "If water is near the panel, outlets or a water heater, keep out of standing water. Switch a breaker off only from a dry spot.",
  },
  {
    t: "Open a low faucet",
    d: "With the main off, a basement or first-floor faucet drains the pressure out of the pipes so the leak slows faster.",
  },
  {
    t: "Call and describe it",
    d: "Tell us what you see and where. We will talk you through anything else that needs doing before the crew gets there.",
  },
];

const situations = [
  {
    s: "A pipe burst or a fitting let go",
    now: "Main water off, then open a low faucet.",
    we: "Find the failure, repair it properly and check the rest of that run.",
    href: "/burst-pipe-repair",
    link: "Burst and frozen pipes",
  },
  {
    s: "Sewage coming up a basement drain",
    now: "Stop all water use in the house, including the washer and dishwasher.",
    we: "Clear the main line, then find out why it blocked.",
    href: "/sewer-backup",
    link: "Sewer backups",
  },
  {
    s: "The boiler stopped in cold weather",
    now: "Check the switch and the pressure gauge. Do not keep resetting it.",
    we: "Diagnose the boiler, circulator or controls and get heat back.",
    href: "/boiler-repair",
    link: "Boiler repair",
  },
  {
    s: "The water heater is leaking",
    now: "Close the cold supply valve on top and turn off the power or gas.",
    we: "Tell you if it is a fitting or a failed tank, and repair or replace.",
    href: "/water-heater-repair",
    link: "Water heater repair",
  },
  {
    s: "No water anywhere in the house",
    now: "Ask a neighbor if they have water. If they do, the problem is likely yours.",
    we: "Trace it to the service line or main valve and repair it.",
    href: "/water-line-replacement",
    link: "Water line repair",
  },
  {
    s: "A toilet keeps overflowing",
    now: "Turn the valve behind the toilet clockwise until it stops.",
    we: "Clear the clog, and check the line if it keeps coming back.",
    href: "/toilet-repair",
    link: "Toilet repair",
  },
];

const faqs: Faq[] = [
  {
    q: "Do you really answer at night and on weekends?",
    a: "Yes. 24-hour emergency service is available every day of the year, including holidays. Call 215.666.3086 and describe what is happening.",
  },
  {
    q: "Where is the main water shutoff in my house?",
    a: "In most homes around here it is in the basement or crawlspace on the wall facing the street, near the water meter. In slab homes and some rowhomes it can be in a utility closet or beside the water heater. If you cannot find it, call and we will help you look.",
  },
  {
    q: "Should I call a plumber or my insurance company first?",
    a: "Stop the water first, then call a plumber to make the plumbing safe. Take photos before you clean up. Most homeowners policies expect you to prevent further damage, so a repair call does not hurt a claim. Your insurer can tell you what your policy covers.",
  },
  {
    q: "Is a slow drain an emergency?",
    a: "Usually not. One slow sink can wait for office hours. It becomes urgent when several drains back up at once, or water comes up in the lowest drain when you run water upstairs. That points to the main line. See [clogged drain cleaning](/drain-cleaning).",
  },
  {
    q: "Do you handle emergencies for businesses?",
    a: "Yes. Restaurants, offices, shops and multi-unit buildings call for the same reasons homes do, plus grease line backups and restroom failures. See [restaurant plumbing](/restaurant-plumbing) and [commercial plumbing](/commercial).",
  },
];

export default function EmergencyPlumberPage() {
  return (
    <>
      {/* Navy hero: the phone number is the page. */}
      <section className="on-navy border-b border-white/10 bg-navy">
        <div className="container-site grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              tone="navy"
              items={[
                { name: "Residential Plumbing", path: "/residential-plumbing" },
                { name: "Emergency Plumber", path: PATH },
              ]}
            />
            <p className="mt-8 inline-flex items-center gap-2 rounded-sm bg-red px-3 py-1.5 text-sm font-bold text-white">
              <Clock3 aria-hidden className="size-4" strokeWidth={2.4} />
              Answered day and night, every day
            </p>
            <h1 className="text-display mt-5 font-black wide text-white">24-hour emergency plumber in Bucks County and Northeast Philly</h1>
            <p className="text-lead mt-6 max-w-2xl text-on-navy">
              Water through a ceiling, sewage up the floor drain, a boiler that quit at midnight in January. Call the shop in Feasterville-Trevose
              and a Master Plumber&apos;s crew gets you through the next few minutes over the phone, then heads out.
            </p>
            <a
              href={business.phone.href}
              className="group mt-9 inline-flex items-center gap-4 rounded-sm bg-red px-6 py-4 text-white shadow-[0_10px_30px_-12px_rgb(215_25_32/0.8)] transition-colors hover:bg-red-700"
              aria-label={`Call Brett Sabol Plumbing at ${business.phone.display}`}
            >
              <Phone aria-hidden className="size-7 shrink-0" strokeWidth={2.2} />
              <span>
                <span className="block text-sm font-semibold text-white/85">Emergency line</span>
                <span className="tabular block font-display text-[1.9rem] font-black leading-none wide sm:text-[2.3rem]">{business.phone.display}</span>
              </span>
            </a>
            <p className="mt-5 text-sm text-on-navy">
              Not urgent?{" "}
              <Link href="/contact#quote" className="font-semibold text-white underline underline-offset-4">
                Send a request
              </Link>{" "}
              and the office will get back to you during business hours.
            </p>
          </div>

          <div className="rounded-md border border-white/15 bg-navy-800 p-7 sm:p-9">
            <h2 className="font-display text-h3 font-extrabold text-white">The next five minutes</h2>
            <p className="mt-2 text-sm text-on-navy">Do these while you wait. None of them need tools.</p>
            <ol className="mt-7 space-y-6">
              {firstMoves.map((m, i) => (
                <li key={m.t} className="grid grid-cols-[2.25rem_1fr] gap-4">
                  <span aria-hidden className="tabular grid size-9 place-items-center rounded-sm border-2 border-sky font-display font-black text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{m.t}</h3>
                    <p className="mt-1 text-[0.97rem] text-on-navy">{m.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Situation table */}
      <section aria-labelledby="em-table" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="em-table"
            title="What is happening, what to do, what we do"
            intro="The calls that come in after hours most often, and the first move for each one."
          />
          <div className="mt-12 overflow-hidden rounded-md border border-line">
            <div className="hidden grid-cols-[1.1fr_1.2fr_1.2fr_auto] gap-6 bg-surface px-6 py-3.5 text-sm font-bold text-navy md:grid">
              <span>What is happening</span>
              <span>Your first move</span>
              <span>What the crew does</span>
              <span className="sr-only">More</span>
            </div>
            <ul className="divide-y divide-line">
              {situations.map((x) => (
                <li key={x.s} className="grid gap-3 px-6 py-6 md:grid-cols-[1.1fr_1.2fr_1.2fr_auto] md:items-start md:gap-6">
                  <p className="font-display text-lg font-bold leading-snug text-navy">{x.s}</p>
                  <p className="text-ink">
                    <span className="font-semibold text-red md:hidden">Now: </span>
                    {x.now}
                  </p>
                  <p className="text-muted">
                    <span className="font-semibold text-navy md:hidden">We: </span>
                    {x.we}
                  </p>
                  <Link href={x.href} className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand hover:underline">
                    {x.link}
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why a Master Plumber */}
      <section aria-labelledby="em-why" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <PhotoFrame photo={photos.kenworth} aspect="3 / 4" position="50% 62%" caption sizes="(min-width: 1024px) 420px, 92vw" className="w-full max-w-[26rem]" />
          <div>
            <SectionHeading
              id="em-why"
              title="Why call a Master Plumber at 2 am"
              intro="An emergency call is about stopping the damage, without leaving a temporary patch that fails a week later."
            />
            <div className="measure mt-7 space-y-4 text-[1.06rem] text-muted">
              <p>
                Brett Sabol holds Master Plumber license #43391 and has more than 25 years in the trade. He grew this company from a one-man
                operation into a family-owned crew that still works out of the same shop on Philmont Avenue in Feasterville-Trevose. The emergency
                number is the shop&apos;s own number, the same one lettered on the trucks.
              </p>
              <p>
                The crew comes ready for the common emergencies: repairing a split line, clearing a main sewer line and getting a hot-water boiler
                running again. If the permanent repair needs parts or daylight, you get a safe temporary fix and a clear plan for finishing it.
              </p>
              <p>
                Because the same company handles{" "}
                <Link href="/jet-drain-cleaning" className="font-semibold text-brand underline underline-offset-4">
                  jet drain cleaning
                </Link>
                ,{" "}
                <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                  sewer line repair
                </Link>{" "}
                and{" "}
                <Link href="/heating" className="font-semibold text-brand underline underline-offset-4">
                  boilers and water heaters
                </Link>
                , one call covers the emergency and whatever it turns out to be underneath.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hours strip */}
      <section aria-labelledby="em-hours" className="section-y">
        <div className="container-site">
          <h2 id="em-hours" className="sr-only">
            Hours
          </h2>
          <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
            {[
              { t: "Emergency line", v: "24 hours", d: "Day and night, weekends and holidays." },
              { t: "Office", v: "Mon to Fri, 8 to 5", d: "Quotes, scheduling and planned work." },
              { t: "Weekends", v: "By appointment", d: "Planned jobs that cannot wait for Monday." },
            ].map((x) => (
              <div key={x.t} className="bg-white p-7">
                <dt className="text-sm font-semibold text-subtle">{x.t}</dt>
                <dd className="mt-1 font-display text-2xl font-black text-navy">{x.v}</dd>
                <dd className="mt-2 text-muted">{x.d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-muted">
            Before any work starts you will hear what the problem is and what fixing it involves. If there is a choice between repairing now and
            replacing later, the choice is yours.
          </p>
        </div>
      </section>

      {/* Review */}
      <section aria-labelledby="em-review" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="em-review" title="A real call, on a holiday" intro="Written by a customer who called on Valentine's Day, quoted exactly." />
          <QuoteBlock id="valentines-day" size="lg" />
        </div>
      </section>

      {/* Coverage */}
      <section aria-labelledby="em-area" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="em-area"
            title="Where the emergency line covers"
            intro="The shop sits close to where Bucks, Montgomery and Philadelphia meet, which keeps drive times short in every direction."
          />
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { n: "Bucks County", href: "/service-areas/bucks-county", p: "Feasterville-Trevose, Bensalem, Southampton, Langhorne, Levittown, Warminster" },
              { n: "Montgomery County", href: "/service-areas/montgomery-county", p: "Huntingdon Valley, Abington, Hatboro, Willow Grove, Jenkintown" },
              { n: "Philadelphia", href: "/service-areas/philadelphia", p: "Somerton, Bustleton, Fox Chase, Torresdale, Mayfair" },
            ].map((a) => (
              <div key={a.n} className="border-t-[3px] border-brand pt-5">
                <Link href={a.href} className="font-display text-lg font-bold text-navy hover:text-brand">
                  {a.n}
                </Link>
                <p className="mt-2 text-muted">{a.p}, and nearby.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="em-faq" className="section-y border-t border-line">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="em-faq" title="Emergency plumbing questions" intro="If water is moving right now, skip the reading and call." />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Water where it should not be? Call now."
        text="Shut off the main if you can, then call. For anything that can wait until morning, send a request and the office will get back to you."
      />

      <section aria-labelledby="em-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="em-related" className="text-h2 font-extrabold wide text-navy">
            Read before it happens
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "What to do in a plumbing emergency", href: "/blog/what-to-do-in-a-plumbing-emergency", blurb: "A calm checklist worth printing for the fridge." },
                { label: "How to keep pipes from freezing", href: "/blog/how-to-prevent-frozen-pipes", blurb: "Winter habits that prevent the worst calls." },
                { label: "Residential Plumbing", href: "/residential-plumbing", blurb: "Everyday repairs once the emergency is over." },
                { label: "Leak Detection", href: "/leak-detection", blurb: "For the leaks you cannot see yet." },
              ]}
            />
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact#quote" variant="outline" size="md">
              Send a non-urgent request
            </ButtonLink>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "24-Hour Emergency Plumbing",
            serviceType: "Emergency plumbing service",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Burst pipe repair", "Sewer backup clearing", "Emergency boiler repair", "Water heater leaks", "Main water line breaks"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
