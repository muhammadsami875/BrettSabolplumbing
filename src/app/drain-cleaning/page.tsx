import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ban, CircleCheck } from "lucide-react";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";
import { FlowSteps } from "@/components/motion/PipeProgress";

const PATH = "/drain-cleaning";
const DESCRIPTION =
  "Clogged kitchen sink, slow tub or a floor drain backing up? Brett Sabol Plumbing clears drains in Bucks County, Montgomery County and Northeast Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "Clogged Drain Cleaning in Bucks County | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const fixtures = [
  { t: "Kitchen sink", d: "Grease, food scraps and coffee grounds that cool and stick inside the line. Often the clog sits in the wall, past the trap." },
  { t: "Bathroom sink", d: "Hair, toothpaste and soap scum caught on the pop-up stopper and in the trap." },
  { t: "Tub and shower", d: "Hair and soap. A slow tub that gurgles when the washer drains may share a line with the laundry." },
  { t: "Toilet", d: "Too much paper, wipes and things that should never go in. See [toilet repair](/toilet-repair) when it keeps happening." },
  { t: "Laundry standpipe", d: "Lint and detergent sludge. An overflowing standpipe during the spin cycle usually means a partial clog downstream." },
  { t: "Basement floor drain", d: "The lowest drain in the house. Water coming up here when you run water upstairs points to the main line." },
];

const dont = [
  "Chemical drain openers. They rarely clear the clog, they are hard on older pipes and they make the job dangerous for whoever opens the line next.",
  "Grease down the kitchen sink, even with hot water. It hardens further down the line.",
  "Flushable wipes. They do not break down the way toilet paper does.",
  "Keeping on plunging when water is rising in another drain. That is pushing waste toward the lowest fixture.",
];

const doThis = [
  "A strainer in the tub and kitchen sink. The cheapest drain cleaning there is.",
  "A plunger with a flange for toilets and a flat cup for sinks.",
  "Wiping greasy pans with a paper towel before washing them.",
  "Calling when two or more drains are slow at the same time.",
];

const faqs: Faq[] = [
  {
    q: "How do I know if the clog is in the main line?",
    a: "If more than one fixture is slow, if the toilet gurgles when the washer drains, or if water comes up in the basement floor drain or tub when you use water elsewhere, the blockage is likely in the main line. One slow sink on its own is usually a local clog.",
  },
  {
    q: "Snake or hydro jetting: which will you use?",
    a: "A cable snake is the right tool for most single-fixture clogs. Jetting scours the whole pipe wall and is better for grease, roots and clogs that keep coming back. Our [jet drain cleaning](/jet-drain-cleaning) page explains the difference in detail.",
  },
  {
    q: "Why does the same drain keep clogging?",
    a: "Repeat clogs usually mean something in the pipe is catching debris: a buildup of grease, a sag in the line, a root intrusion or a fitting with the wrong slope. Clearing it again is a short-term fix. Finding the cause is the real one. Our guide on [why drains keep clogging](/blog/why-does-my-drain-keep-clogging) goes through the usual reasons.",
  },
  {
    q: "Do you clean drains for restaurants and businesses?",
    a: "Yes. Kitchen grease lines, floor drains and restroom lines for restaurants, shops and offices. See [restaurant plumbing](/restaurant-plumbing).",
  },
];

export default function DrainCleaningPage() {
  return (
    <>
      {/* Centered hero with a wide photo band below */}
      <section className="border-b border-line bg-white">
        <div className="container-site pt-10 sm:pt-14 lg:pt-20">
          <Breadcrumbs
            items={[
              { name: "Jet Drain Cleaning", path: "/jet-drain-cleaning" },
              { name: "Clogged Drains", path: PATH },
            ]}
          />
          <div className="mx-auto mt-8 max-w-4xl text-center">
            <h1 className="text-display font-black wide text-navy">
              Clogged drain cleaning for every drain in the <span className="text-brand">house</span>
            </h1>
            <p className="text-lead mx-auto mt-6 max-w-2xl text-muted">
              Kitchen sink, tub, toilet or the floor drain in the basement. We clear the clog, tell you where it was and why it formed, and
              recommend jetting only when the line actually needs it.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a visit
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="container-site mt-12 pb-10 sm:pb-14 lg:pb-16">
          <PhotoFrame
            photo={photos.truckBox}
            aspect="21 / 9"
            position="30% 55%"
            priority
            sizes="(min-width: 1280px) 1248px, 96vw"
            frameClassName="shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      {/* Fixture index */}
      <section aria-labelledby="dc-fixtures" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="dc-fixtures"
            title="What usually clogs each drain"
            intro="Each fixture has its own usual suspect. Knowing which one tells you a lot about where the clog is and how to clear it."
          />
          <dl className="mt-12 grid gap-x-12 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {fixtures.map((f) => (
              <div key={f.t} className="border-t-2 border-navy py-6">
                <dt className="font-display text-h3 font-extrabold text-navy">{f.t}</dt>
                <dd className="mt-2 text-muted">
                  <RichText text={f.d} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* One drain or many */}
      <section aria-labelledby="dc-one" className="section-y border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading id="dc-one" title="One slow drain, or several?" intro="This is the single most useful question to answer before you call." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-md border border-line bg-white p-8">
              <p className="text-sm font-bold text-subtle">If it is one fixture</p>
              <h3 className="mt-2 font-display text-h3 font-extrabold text-navy">A local clog in the trap or branch line</h3>
              <p className="mt-3 text-muted">
                A strainer, a plunger or removing and cleaning the trap may solve it. If it does not, a cable snake clears the branch line to the
                stack. Usually a quick visit.
              </p>
            </div>
            <div className="rounded-md border-2 border-red bg-white p-8">
              <p className="text-sm font-bold text-red">If it is two or more</p>
              <h3 className="mt-2 font-display text-h3 font-extrabold text-navy">A blockage in the main line</h3>
              <p className="mt-3 text-muted">
                Stop running water and do not keep flushing. The main sewer line needs clearing from a cleanout, and it is worth finding out what
                caused it. If wastewater is already coming up the floor drain, see{" "}
                <Link href="/sewer-backup" className="font-semibold text-brand underline underline-offset-4">
                  sewer backups
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Do and do not */}
      <section aria-labelledby="dc-habits" className="section-y">
        <div className="container-site">
          <SectionHeading id="dc-habits" title="Habits that keep drains clear" />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="flex items-center gap-2.5 font-display text-h3 font-extrabold text-red">
                <Ban aria-hidden className="size-6" strokeWidth={2} />
                Skip these
              </h3>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {dont.map((x) => (
                  <li key={x} className="py-4 text-muted">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2.5 font-display text-h3 font-extrabold text-brand">
                <CircleCheck aria-hidden className="size-6" strokeWidth={2} />
                Do these instead
              </h3>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {doThis.map((x) => (
                  <li key={x} className="py-4 text-muted">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How we clear it */}
      <section aria-labelledby="dc-how" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              id="dc-how"
              tone="navy"
              title="How a drain call goes"
              intro="Start with the least invasive tool that will actually work, and only move up when the line needs it."
            />
            <Link href="/jet-drain-cleaning" className="mt-8 inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4">
              When hydro jetting is the better tool
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <FlowSteps
            tone="navy"
            steps={[
              { title: "Ask the right questions", text: "Which drains, since when, and what happens when other fixtures run. That narrows down where the clog is before any tool comes out." },
              { title: "Clear it from the closest access", text: "The trap, a cleanout or the fixture itself, with a cable sized for the pipe so nothing gets damaged." },
              { title: "Test it with real water", text: "Run the fixture and the ones around it hard, so a partial clear does not pass for a fixed drain." },
              { title: "Tell you what was in there", text: "Grease, hair, roots or a foreign object. If it points to a deeper problem, you hear it plainly with the options." },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="dc-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="dc-faq" title="Clogged drain questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Drain backed up? Get it cleared properly."
        text="Call the shop with which drains are slow and what you have tried. If water is coming up the basement floor drain, stop using water and call right away."
      />

      <section aria-labelledby="dc-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="dc-related" className="text-h2 font-extrabold wide text-navy">
            When it is more than a clog
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "High-pressure jetting for grease and roots." },
                { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "When the main line is blocked." },
                { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "When the pipe itself is broken." },
                { label: "Why does my drain keep clogging?", href: "/blog/why-does-my-drain-keep-clogging", blurb: "The usual reasons and the real fixes." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Clogged Drain Cleaning",
            serviceType: "Drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Kitchen sink drain cleaning", "Bathroom sink and tub drains", "Toilet clogs", "Laundry drain cleaning", "Main line clearing"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
