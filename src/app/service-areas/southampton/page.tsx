import type { Metadata } from "next";
import Link from "next/link";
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
import { FlowSteps } from "@/components/motion/PipeProgress";

const PATH = "/service-areas/southampton";
const DESCRIPTION =
  "Plumber in Southampton, PA. Brett Sabol Plumbing repairs pipes, water heaters, boilers and sewer lines in Upper Southampton, and restores the yard after a dig.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Southampton, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const faqs: Faq[] = [
  {
    q: "Is Southampton the same as Feasterville?",
    a: "No. Feasterville sits in Lower Southampton Township, where our shop is. Southampton usually means Upper Southampton Township, just to the north. We work in both every week.",
  },
  {
    q: "My split-level has a bathroom below the sewer line. Is that a problem?",
    a: "Some lower-level bathrooms and laundry rooms sit below the level of the sewer line and rely on an ejector pump to lift waste up. If that fixture backs up or the pump runs constantly, call. If it is only one slow drain, it may be a simple clog. See [clogged drain cleaning](/drain-cleaning).",
  },
  {
    q: "Will you fix my sidewalk after a sewer or water line repair?",
    a: "Yes. Restoring the surface is part of the job. The trench is backfilled and compacted, and the lawn, driveway or sidewalk section is put back.",
  },
  {
    q: "Do you service boilers in Southampton?",
    a: "Yes. Hot-water boilers and baseboard heat are common in homes here. We repair circulators, expansion tanks, valves and leaks. See [boiler repair](/boiler-repair).",
  },
];

export default function SouthamptonPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-end gap-10 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Bucks County", path: "/service-areas/bucks-county" },
                { name: "Southampton", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Plumber in <span className="text-brand">Southampton</span>, PA, one township over from the shop
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Upper Southampton is next door to our shop in Lower Southampton, so the trucks are in town most weeks. Repairs, water heaters,
              boilers, drains and sewer lines, and the yard put back when the work is underground.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line text-[0.95rem]">
            {[
              ["Township", "Upper Southampton"],
              ["County", "Bucks"],
              ["Main roads", "Street Road, Second Street Pike"],
              ["Neighbors", "Feasterville, Holland, Churchville, Warminster"],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="text-sm font-semibold text-subtle">{k}</dt>
                <dd className="mt-0.5 font-semibold text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Homes */}
      <section aria-labelledby="sh-homes" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="sh-homes"
            title="Ranches, split-levels and colonials"
            intro="Much of Upper Southampton was built as single-family neighborhoods in the second half of the twentieth century. Each house style has its own plumbing habits."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                t: "Ranch homes",
                d: "Everything on one level, often with the water heater and boiler in the basement or a utility room. Long horizontal drain runs can collect buildup.",
              },
              {
                t: "Split-levels",
                d: "Lower-level bathrooms and laundry may sit below the sewer line and depend on an ejector pump. Backups there point to the pump or the main line.",
              },
              {
                t: "Two-story colonials",
                d: "Bathrooms stacked over the kitchen or living room. A ceiling stain downstairs is often the first sign of a leak at a tub or toilet above.",
              },
            ].map((x) => (
              <div key={x.t}>
                <h3 className="border-b-2 border-navy pb-3 font-display text-h3 font-extrabold text-navy">{x.t}</h3>
                <p className="mt-4 text-muted">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-muted">
            Whatever the style, the most common calls are the same ones we get across the county: a{" "}
            <Link href="/water-heater-repair" className="font-semibold text-brand underline underline-offset-4">
              water heater
            </Link>{" "}
            at the end of its life, a{" "}
            <Link href="/leak-detection" className="font-semibold text-brand underline underline-offset-4">
              hidden leak
            </Link>
            , a{" "}
            <Link href="/toilet-repair" className="font-semibold text-brand underline underline-offset-4">
              toilet that will not stop running
            </Link>{" "}
            and a main line slowed by roots.
          </p>
        </div>
      </section>

      {/* Restoration */}
      <section aria-labelledby="sh-restore" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <PhotoFrame photo={photos.sidewalkRestore} aspect="3 / 4" caption sizes="(min-width: 1024px) 420px, 92vw" className="w-full max-w-[26rem]" />
          <div>
            <SectionHeading
              id="sh-restore"
              title="Underground work, and the yard put back"
              intro="Sewer and water lines run under lawns, driveways and sidewalks. Getting to them means digging, and finishing the job means restoring what was dug."
            />
            <div className="mt-10">
              <FlowSteps
                steps={[
                  { title: "Find the problem", text: "Clear the line and narrow down where it is broken or leaking before any digging starts." },
                  { title: "Dig and repair", text: "Open the ground, shore the trench where it needs it and replace the damaged pipe." },
                  { title: "Rebuild the base", text: "Backfill in layers and compact it, like the sidewalk base in this photo, so the surface does not settle later." },
                  { title: "Restore the surface", text: "Lawn, driveway or sidewalk section put back so the job is finished, not just covered over." },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sh-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="sh-faq" title="Southampton questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Southampton neighbors, call the shop."
        text="We are one township over. Call for anything urgent, or send a request with what is going on and we will get back to you."
      />

      <section aria-labelledby="sh-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="sh-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Feasterville-Trevose", href: "/service-areas/feasterville-trevose", blurb: "Lower Southampton, home of the shop." },
                { label: "Warminster", href: "/service-areas/warminster", blurb: "Up Street Road to the northwest." },
                { label: "Huntingdon Valley", href: "/service-areas/huntingdon-valley", blurb: "Across County Line Road." },
                { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "How a dig and restoration comes together." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Southampton, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Southampton, PA", places: ["Upper Southampton"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
