import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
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

const PATH = "/radiant-heating";
const DESCRIPTION =
  "Radiant floor or hydronic heat not warming up? Brett Sabol Plumbing repairs radiant manifolds, loops and zones in Bucks County, Montgomery County and Philly.";

export const metadata: Metadata = pageMetadata({
  title: "Radiant Floor Heating Repair | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const flow = [
  { t: "Boiler", d: "Heats the water" },
  { t: "Mixing valve", d: "Cools it to a floor-safe temperature" },
  { t: "Circulator", d: "Pushes it through the system" },
  { t: "Manifold", d: "Splits it into loops" },
  { t: "Loops", d: "Warm the floor, which warms the room" },
];

const problems = [
  { t: "One zone stays cold", d: "A stuck zone valve or actuator, air in that loop, or a thermostat that is not calling." },
  { t: "Floors warm up too slowly", d: "Water temperature set too low, a failing circulator, or a mixing valve out of adjustment." },
  { t: "Pressure keeps dropping", d: "A leak somewhere in the system. In a slab it may show as a warm, damp spot or a crack." },
  { t: "Gurgling at the manifold", d: "Air trapped in the loops. Purging each loop one at a time usually clears it." },
  { t: "Floors too hot", d: "A mixing valve that has failed open, sending boiler-temperature water into the floor." },
];

const faqs: Faq[] = [
  {
    q: "What is the difference between radiant and hydronic heat?",
    a: "Hydronic means heating with hot water. Radiant is one kind of hydronic heat where tubing in the floor or walls warms the surfaces of the room. Baseboard and cast iron radiators are hydronic too, but they heat the air more than the surfaces.",
  },
  {
    q: "Can a leak in a slab radiant system be repaired?",
    a: "Sometimes. If the leak can be located and reached, a section of tubing can be repaired. With very old copper in a slab, multiple leaks may mean it is time to abandon those loops and heat the space another way, such as baseboard. We will tell you which makes sense.",
  },
  {
    q: "Can radiant heat be added during a remodel?",
    a: "Yes. Tubing can go in a new slab, under a subfloor or in a thin pour over the existing floor, connected to a manifold and a heat source. It is easiest when the floor is already opened up for a renovation.",
  },
  {
    q: "How long does it take a radiant floor to warm up?",
    a: "Longer than baseboard. A radiant floor, especially in concrete, can take hours to come up to temperature. That is why radiant systems work best set to a steady temperature rather than turned way down and back up each day.",
  },
];

export default function RadiantHeatingPage() {
  return (
    <>
      {/* Full-width headline, then three columns */}
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { name: "Heating", path: "/heating" },
              { name: "Radiant Heating", path: PATH },
            ]}
          />
          <h1 className="text-display mt-6 max-w-5xl font-black wide text-navy">
            Radiant floor heating repair and <span className="text-brand">hydronic</span> service
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.8fr_0.9fr] lg:gap-12">
            <div>
              <p className="text-lead text-muted">
                Warm floors and quiet, even heat, as long as every part of the system is doing its job. We repair the manifolds, loops, mixing
                valves and pumps that make radiant heat work.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <CallButton />
                <ButtonLink href="/contact#quote" variant="outline" size="lg">
                  Request a visit
                </ButtonLink>
              </div>
            </div>
            <PhotoFrame photo={photos.radiant} aspect="4 / 5" position="85% 30%" priority sizes="(min-width: 1024px) 340px, 92vw" className="w-full max-w-[24rem]" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-navy">Systems we work on</h2>
              <CheckList
                className="mt-4"
                items={[
                  "Radiant tubing in concrete slabs",
                  "Radiant under wood subfloors",
                  "Manifolds and loop balancing",
                  "Mixing valves and circulators",
                  "Baseboard and radiator loops",
                  "Boiler-fed radiant zones",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flow diagram */}
      <section aria-labelledby="rh-flow" className="section-y bg-surface">
        <div className="container-site">
          <SectionHeading id="rh-flow" title="How the heat gets to your floor" intro="Five parts in a row. When a floor is cold, the problem is in one of them." />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {flow.map((f, i) => (
              <li key={f.t} className="relative flex items-center gap-3 lg:block">
                <div className="flex-1 rounded-md border border-line bg-white p-5 lg:mr-6">
                  <span aria-hidden className="tabular text-sm font-black text-brand">
                    {i + 1}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-navy">{f.t}</h3>
                  <p className="mt-1 text-[0.95rem] text-muted">{f.d}</p>
                </div>
                {i < flow.length - 1 ? (
                  <ChevronRight aria-hidden className="hidden size-6 text-brand lg:absolute lg:right-0 lg:top-1/2 lg:block lg:-translate-y-1/2" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Problems */}
      <section aria-labelledby="rh-problems" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="rh-problems" title="Common radiant problems and their causes" />
          <dl className="border-t border-line">
            {problems.map((p) => (
              <div key={p.t} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-display text-lg font-bold text-navy">{p.t}</dt>
                <dd className="text-muted">{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Levittown slab story */}
      <section aria-labelledby="rh-slab" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="rh-slab"
            tone="navy"
            title="Slab radiant in older Lower Bucks homes"
            intro="Many of the original Levittown houses, built in the 1950s, were heated by copper tubing set right into the concrete slab."
          />
          <div className="space-y-4 text-on-navy">
            <p>
              That copper has been in wet concrete for around seventy years. Some systems still run, many have developed leaks, and plenty have been
              abandoned in favor of baseboard. The same kind of slab heat shows up in other homes of that era around the county.
            </p>
            <p>
              If your slab system is losing pressure, the first job is to find out whether the leak is in the slab or somewhere easier, like the
              boiler piping. From there you can decide between repair and moving to another kind of heat with the facts in hand.
            </p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              <Link href="/service-areas/levittown" className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4">
                Plumbing in Levittown
                <ArrowRight aria-hidden className="size-4" />
              </Link>
              <Link href="/boiler-repair" className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4">
                Boiler repair
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Remodel */}
      <section aria-labelledby="rh-remodel" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading id="rh-remodel" title="Adding radiant to a bathroom, kitchen or addition" />
            <div className="measure mt-7 space-y-4 text-[1.06rem] text-muted">
              <p>
                When a floor is coming up anyway, it is the best time to put radiant in. A bathroom with warm tile, a basement that finally feels
                comfortable, or an addition that never kept up with the rest of the house are all good candidates.
              </p>
              <p>
                The tubing needs a heat source and a manifold, and the loops have to be laid out so every part of the floor warms evenly. Neat,
                well-labeled piping at the manifold makes the system easy to service for decades, which is exactly what the photo at the top of this
                page shows.
              </p>
            </div>
          </div>
          <div className="self-start rounded-md border border-line bg-surface p-7">
            <h3 className="font-display text-lg font-extrabold text-navy">Good to know before you plan</h3>
            <ul className="mt-4 space-y-3 text-muted">
              <li>Floor coverings matter. Tile and stone carry heat best. Thick carpet and pad slow it down.</li>
              <li>Each room or area usually gets its own loop, and often its own thermostat.</li>
              <li>The heat source must be sized for the extra load.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="rh-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="rh-faq" title="Radiant heat questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Cold floors where they should be warm?"
        text="Call the shop or send a request describing which zones are cold and what the boiler gauge reads. That helps us come prepared."
      />

      <section aria-labelledby="rh-related" className="section-y">
        <div className="container-site">
          <h2 id="rh-related" className="text-h2 font-extrabold wide text-navy">
            The rest of the system
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Boiler Repair", href: "/boiler-repair", blurb: "The heat source behind every radiant floor." },
                { label: "Why is my boiler losing pressure?", href: "/blog/why-is-my-boiler-losing-pressure", blurb: "Pressure drops and what they mean." },
                { label: "Heating", href: "/heating", blurb: "Boilers, radiant heat and water heaters." },
                { label: "Tankless Water Heaters", href: "/tankless-water-heaters", blurb: "On-demand hot water for the house." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Radiant Floor Heating Repair",
            serviceType: "Radiant and hydronic heating",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Radiant floor heating repair", "Radiant manifold service", "Mixing valve and circulator repair", "Slab radiant leak diagnosis", "Radiant heat for remodels"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
