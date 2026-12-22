import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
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

const PATH = "/service-areas/abington";
const DESCRIPTION =
  "Plumber in Abington Township, PA: Roslyn, Willow Grove, Glenside, Ardsley and Rydal. Older home repiping, boilers, drains and sewer lines from Brett Sabol.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Abington, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const neighborhoods = ["Roslyn", "Willow Grove", "Glenside", "Ardsley", "Crestmont", "Rydal", "Meadowbrook", "McKinley", "Hollywood", "Noble", "Abington"];

const table = [
  {
    see: "Low pressure on upper floors",
    why: "Galvanized supply pipe narrowed by rust inside, or an undersized line from an old renovation.",
    fix: "Replace the worst runs with copper or PEX, starting where the restriction is.",
  },
  {
    see: "Rust stains or a leak at a drain stack",
    why: "Cast iron drains rusting through from the inside after many decades.",
    fix: "Replace the failing section and connect it to the sound pipe with proper transition fittings.",
  },
  {
    see: "Radiators slow to heat",
    why: "Air in the system, sludge in older piping, or a tired circulator.",
    fix: "Bleed and balance the system, and repair the pump or valves at the boiler.",
  },
  {
    see: "Slow drains through the whole house",
    why: "Roots or buildup in an older sewer lateral running to the street.",
    fix: "Jet the line clean, then repair or replace any broken section.",
  },
];

const faqs: Faq[] = [
  {
    q: "Which Abington neighborhoods do you serve?",
    a: "All of Abington Township, including Roslyn, Willow Grove, Glenside, Ardsley, Crestmont, Rydal, Meadowbrook, McKinley, Hollywood and Noble, plus nearby Jenkintown and Elkins Park.",
  },
  {
    q: "Do I need to repipe my whole house?",
    a: "Not always. In many older homes the worst pipe is in a few runs, often the main line from the meter and the lines to the upstairs bathroom. Replacing those first can solve the pressure problem without opening every wall. You will get a clear picture before anything is decided.",
  },
  {
    q: "Can you work around plaster walls?",
    a: "Yes. Older Abington homes often have plaster, and we plan access to keep openings small, using basements, closets and existing chases wherever possible.",
  },
  {
    q: "Do you handle emergencies in Abington?",
    a: "Yes. 24-hour emergency service is available. Call 215.666.3086. See [emergency plumber](/emergency-plumber).",
  },
  {
    q: "Could my older Abington home have a lead service line?",
    a: "Some homes built before the 1950s do. You can often see the material where the water line comes through the basement wall before the meter: lead is dull gray and soft enough to scratch easily with a key. Your water supplier may also have your address in its service line inventory. See [water line replacement](/water-line-replacement).",
  },
];

export default function AbingtonPage() {
  return (
    <>
      {/* Hero: neighborhoods as the visual */}
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { name: "Service Areas", path: "/service-areas" },
              { name: "Montgomery County", path: "/service-areas/montgomery-county" },
              { name: "Abington", path: PATH },
            ]}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-display font-black wide text-navy">
                Plumber in <span className="text-brand">Abington Township</span> for older homes and everything since
              </h1>
              <p className="text-lead mt-6 max-w-xl text-muted">
                Abington is full of houses with real history: stone twins, early twentieth century singles, and plumbing that has been updated a room
                at a time. We repair and replace it carefully, with as little disruption as possible.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CallButton />
                <ButtonLink href="/contact#quote" variant="outline" size="lg">
                  Request a quote
                </ButtonLink>
              </div>
            </div>
            <div className="self-end">
              <p className="text-sm font-semibold text-subtle">Across the township</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3">
                {neighborhoods.map((n) => (
                  <li key={n} className="flex items-center gap-2 border-b border-line py-3 font-display font-bold text-navy">
                    <MapPin aria-hidden className="size-4 shrink-0 text-brand" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* See, why, fix table */}
      <section aria-labelledby="ab-table" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="ab-table"
            title="Older home problems, explained"
            intro="What you notice, why it happens in houses of this age, and how it gets fixed."
          />
          <div className="mt-12 overflow-x-auto rounded-md border border-line">
            <table className="w-full min-w-[46rem] text-left">
              <caption className="sr-only">Common plumbing problems in older Abington homes</caption>
              <thead className="bg-surface text-sm text-navy">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-bold">What you notice</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">Why it happens</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">How it is fixed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {table.map((r) => (
                  <tr key={r.see} className="align-top">
                    <th scope="row" className="px-6 py-5 font-display text-lg font-bold text-navy">{r.see}</th>
                    <td className="px-6 py-5 text-muted">{r.why}</td>
                    <td className="px-6 py-5 text-ink">{r.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Careful work */}
      <section aria-labelledby="ab-care" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              id="ab-care"
              title="Updating old plumbing without tearing the house apart"
              intro="The goal in an older home is to fix what is failing and leave what is good."
            />
            <div className="measure mt-7 space-y-4 text-[1.06rem] text-muted">
              <p>
                Copper and brass that are still sound can stay. Galvanized pipe that is rusting shut and cast iron that is rusting through get
                replaced, and the new pipe is joined to the old with the right transition fittings so the connection does not become the next leak.
              </p>
              <p>
                New shutoff valves go in where the old ones have seized, like the ones in this photo, so the next repair can be isolated to one room
                instead of shutting off the whole house.
              </p>
              <p>
                For hidden leaks in plaster walls and ceilings, start with{" "}
                <Link href="/leak-detection" className="font-semibold text-brand underline underline-offset-4">
                  leak detection
                </Link>
                . For the boiler and radiators, see{" "}
                <Link href="/boiler-repair" className="font-semibold text-brand underline underline-offset-4">
                  boiler repair
                </Link>
                .
              </p>
            </div>
          </div>
          <PhotoFrame photo={photos.copperValves} aspect="4 / 3.2" caption sizes="(min-width: 1024px) 460px, 92vw" className="w-full max-w-[30rem] lg:justify-self-end" />
        </div>
      </section>

      <section aria-labelledby="ab-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="ab-faq" title="Abington questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Older home in Abington? Call the shop."
        text="Call for anything urgent, or send a request describing the house and the problem, and we will get back to you as soon as possible."
      />

      <section aria-labelledby="ab-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="ab-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Huntingdon Valley", href: "/service-areas/huntingdon-valley", blurb: "Lower Moreland and Bethayres." },
                { label: "Montgomery County", href: "/service-areas/montgomery-county", blurb: "Jenkintown, Elkins Park, Hatboro and more." },
                { label: "Northeast Philadelphia", href: "/service-areas/philadelphia", blurb: "Fox Chase and Burholme, next door." },
                { label: "Water Line Repair", href: "/water-line-replacement", blurb: "Old service lines from the street." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Abington, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Abington Township, PA", places: neighborhoods.slice(0, 10) },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
