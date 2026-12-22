import type { Metadata } from "next";
import Link from "next/link";
import { Snowflake } from "lucide-react";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { CheckList, LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PipeRow } from "@/components/motion/PipeProgress";

const PATH = "/burst-pipe-repair";
const DESCRIPTION =
  "Burst or frozen pipe in Bucks County or Northeast Philly? Master Plumber Brett Sabol repairs split copper, PEX and galvanized lines. 24-hour emergency service.";

export const metadata: Metadata = pageMetadata({
  title: "Burst and Frozen Pipe Repair | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const stages = [
  { t: "The cold snap", d: "A few nights in the teens, wind on an outside wall, and a pipe in an unheated spot drops below freezing." },
  { t: "An ice plug forms", d: "Ice blocks the pipe. Water trapped between the plug and a closed faucet has nowhere to go." },
  { t: "Pressure builds", d: "As more water freezes it expands, and pressure in that trapped section climbs until the pipe gives." },
  { t: "The thaw shows it", d: "The split is quiet while frozen. Water starts pouring once the ice melts, often hours later." },
];

const riskySpots = [
  { t: "Outside walls", d: "Kitchen and bathroom supply lines that run inside an exterior wall, especially on the north and west sides." },
  { t: "Crawlspaces and garages", d: "Lines under a floor or through an attached garage get very little heat from the house." },
  { t: "Hose bibs", d: "Outdoor faucets left with a hose connected trap water in the valve body, which splits inside the wall." },
  { t: "Over unheated additions", d: "Sunrooms, porches converted to rooms and bump-outs that were added without enough insulation." },
  { t: "Near basement windows and sill plates", d: "Cold air leaks around old windows and rim joists and lands right on the pipe." },
];

const materials = [
  { m: "Copper", found: "Most homes built or replumbed since the 1960s", repair: "Cut out the split section and sweat or press in new pipe and fittings." },
  { m: "PEX", found: "Newer homes, additions and recent repairs", repair: "More forgiving in a freeze, but fittings can still crack. Replace the fitting or section." },
  { m: "CPVC", found: "Some 1980s and 1990s homes", repair: "Brittle when cold. Cracked pieces are cut out and replaced, often with a short run of PEX or copper." },
  { m: "Galvanized steel", found: "Older homes in Northeast Philly and Lower Bucks", repair: "Already corroded inside, so a freeze often finishes it off. Replacing the run usually makes more sense than patching." },
];

const faqs: Faq[] = [
  {
    q: "How do I know if a pipe is frozen?",
    a: "A faucet that gives a trickle or nothing on a very cold morning, while other faucets work, usually has a frozen line feeding it. You may also see frost on an exposed pipe or notice the toilet will not refill.",
  },
  {
    q: "Can I thaw a frozen pipe myself?",
    a: "If you can reach the pipe and it is not split, open the faucet it feeds and warm the pipe gently with a hair dryer, starting near the faucet and working back. Never use a torch or open flame. If you cannot find the frozen spot or you see a crack, shut off the main and call.",
  },
  {
    q: "Will the pipe burst again in the same place?",
    a: "Not if the reason it froze is dealt with. Part of the repair is looking at why that run got cold: an air leak, missing insulation or a line routed through an unheated space. Sometimes the right answer is rerouting a short section to a warmer spot.",
  },
  {
    q: "Is a burst pipe covered by homeowners insurance?",
    a: "Sudden water damage from a burst pipe is often covered, but policies differ, and damage from a home left unheated may not be. Take photos, keep the damaged pipe section if you can, and ask your insurer. We can describe what failed for your claim.",
  },
  {
    q: "How long does a burst pipe repair take?",
    a: "A single split in an exposed copper line is often repaired in a single visit. Pipes inside finished walls or ceilings take longer because the drywall has to be opened to reach them. You will know the plan before work starts.",
  },
];

export default function BurstPipeRepairPage() {
  return (
    <>
      {/* Split hero, photo on the left */}
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
          <div className="order-2 mx-auto w-full max-w-[28rem] lg:order-1 lg:ml-0">
            <PhotoFrame
              photo={photos.sewerSnow}
              aspect="4 / 4.6"
              priority
              sizes="(min-width: 1024px) 460px, 92vw"
              frameClassName="shadow-[var(--shadow-lift)]"
            />
            <p className="mt-3 text-sm text-subtle">A winter dig in a front yard. Frozen ground does not stop a repair.</p>
          </div>
          <div className="order-1 lg:order-2">
            <Breadcrumbs
              items={[
                { name: "Residential Plumbing", path: "/residential-plumbing" },
                { name: "Burst Pipe Repair", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Burst and frozen <span className="text-brand">pipe repair</span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              A split pipe can put hundreds of gallons on the floor in an hour. Shut off the main water, then call. Master Plumber Brett Sabol&apos;s
              crew repairs the break, checks the rest of the run and fixes the reason it froze in the first place.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/emergency-plumber" variant="outline" size="lg">
                What to do right now
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* How it happens, on the pipe line */}
      <section aria-labelledby="bp-how" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="bp-how"
            title="Why the leak shows up after the cold is gone"
            intro="Pipes rarely burst at the ice itself. They split in the section between the ice and a closed faucet, where pressure has nowhere to go."
          />
          <div className="mt-14">
            <PipeRow>
              <ol className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-6">
                {stages.map((s, i) => (
                  <li key={s.t}>
                    <span
                      aria-hidden
                      className="tabular relative z-10 grid size-[2.75rem] place-items-center rounded-full border-[3px] border-brand bg-white font-display text-lg font-extrabold text-brand"
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-h3 font-bold text-navy">{s.t}</h3>
                    <p className="mt-2 text-muted">{s.d}</p>
                  </li>
                ))}
              </ol>
            </PipeRow>
          </div>
        </div>
      </section>

      {/* Risky spots, on navy */}
      <section aria-labelledby="bp-spots" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Snowflake aria-hidden className="size-9 text-sky" strokeWidth={1.6} />
            <SectionHeading
              id="bp-spots"
              tone="navy"
              className="mt-5"
              title="Where pipes freeze in homes around here"
              intro="Bucks County and Philadelphia winters swing between mild and bitter. Most burst pipes we see come from the same handful of places."
            />
          </div>
          <dl className="divide-y divide-white/15 border-y border-white/15">
            {riskySpots.map((r) => (
              <div key={r.t} className="grid gap-2 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-display text-lg font-bold text-white">{r.t}</dt>
                <dd className="text-on-navy">{r.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Materials table */}
      <section aria-labelledby="bp-materials" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="bp-materials"
            title="How the repair depends on the pipe"
            intro="Homes in our area have every kind of supply pipe, sometimes three kinds in one basement. Each one fails and gets repaired a little differently."
          />
          <div className="mt-12 overflow-x-auto rounded-md border border-line">
            <table className="w-full min-w-[40rem] text-left">
              <caption className="sr-only">Supply pipe materials and how a burst is repaired</caption>
              <thead className="bg-surface text-sm text-navy">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-bold">Pipe</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">Where you find it</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">How a burst is repaired</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {materials.map((m) => (
                  <tr key={m.m} className="align-top">
                    <th scope="row" className="px-6 py-5 font-display text-lg font-bold text-navy">{m.m}</th>
                    <td className="px-6 py-5 text-muted">{m.found}</td>
                    <td className="px-6 py-5 text-ink">{m.repair}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The repair */}
      <section aria-labelledby="bp-repair" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              id="bp-repair"
              title="What a proper repair includes"
              intro="Stopping the water is the first job. Making sure it does not happen again next January is the second."
            />
            <CheckList
              className="mt-9"
              items={[
                "Locating every split, not only the one that is spraying",
                "Cutting out damaged pipe back to sound material",
                "New pipe and fittings matched to what is there",
                "Pressure check of the line before the walls close up",
                "A look at why it froze: air leaks, insulation, routing",
                "Rerouting a short run to a warmer spot when that is the real fix",
              ]}
            />
            <p className="mt-9 max-w-xl text-muted">
              If a frozen pipe also took out the main shutoff, the water heater or the boiler, the same crew handles it. See{" "}
              <Link href="/water-heater-repair" className="font-semibold text-brand underline underline-offset-4">
                water heater repair
              </Link>{" "}
              and{" "}
              <Link href="/boiler-repair" className="font-semibold text-brand underline underline-offset-4">
                boiler repair
              </Link>
              .
            </p>
          </div>
          <PhotoFrame photo={photos.copperValves} aspect="4 / 3" caption sizes="(min-width: 1024px) 480px, 92vw" className="w-full max-w-[32rem] lg:justify-self-end" />
        </div>
      </section>

      <section aria-labelledby="bp-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="bp-faq" title="Burst pipe questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Pipe split? Shut off the main and call."
        text="24-hour emergency service is available across Bucks County, Montgomery County and Philadelphia. The number is the same day or night."
      />

      <section aria-labelledby="bp-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="bp-related" className="text-h2 font-extrabold wide text-navy">
            Before and after a freeze
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "How to keep pipes from freezing", href: "/blog/how-to-prevent-frozen-pipes", blurb: "Simple habits for the coldest nights." },
                { label: "24-Hour Emergency Plumber", href: "/emergency-plumber", blurb: "What to do in the first five minutes." },
                { label: "Leak Detection", href: "/leak-detection", blurb: "Leaks inside walls that freezing left behind." },
                { label: "Water Line Repair", href: "/water-line-replacement", blurb: "When the buried line to the house is the one that broke." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Burst and Frozen Pipe Repair",
            serviceType: "Pipe repair",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Burst pipe repair", "Frozen pipe repair", "Copper pipe repair", "PEX and CPVC repair", "Galvanized pipe replacement"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
