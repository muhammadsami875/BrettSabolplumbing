import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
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

const PATH = "/service-areas/warminster";
const DESCRIPTION =
  "Plumber in Warminster, PA and Ivyland. Water heaters, boilers, leaks, drains and sewer lines for the township's postwar homes, from Master Plumber Brett Sabol.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Warminster, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const calls = [
  { t: "Water heaters", d: "Tanks reaching the end of their life, and owners asking whether tankless makes sense.", href: "/water-heater-repair" },
  { t: "Boilers and baseboard", d: "Pressure swings, noisy pipes and zones that stay cold.", href: "/boiler-repair" },
  { t: "Main line clogs", d: "Roots and grease in older laterals, cleared with jetting.", href: "/jet-drain-cleaning" },
  { t: "Leaks and supply lines", d: "Ceiling stains, pinholes in older copper and tired shutoff valves.", href: "/leak-detection" },
  { t: "Toilets and fixtures", d: "Running toilets, leaks at the floor and new installs.", href: "/toilet-repair" },
  { t: "Businesses", d: "Restroom repairs, hot water and yearly backflow tests along York and Street Roads.", href: "/commercial" },
];

const faqs: Faq[] = [
  {
    q: "Do you serve Ivyland and the Warminster side of County Line Road?",
    a: "Yes. We cover Warminster Township and Ivyland Borough, and across County Line Road into Hatboro and Horsham in Montgomery County.",
  },
  {
    q: "How do I find out about my water quality in Warminster?",
    a: "Your water supplier publishes a yearly water quality report, often called a Consumer Confidence Report, that lists what was tested and found. If you are on a private well, testing is up to you. We can talk about plumbing changes once you know what you are dealing with.",
  },
  {
    q: "My house was built in the 1950s. What should I keep an eye on?",
    a: "The water heater age, any original galvanized supply pipe, the main shutoff valve, and the sewer lateral if you have mature trees. A quick look at each can head off the most common emergencies.",
  },
  {
    q: "Is 24-hour emergency service available in Warminster?",
    a: "Yes. Call 215.666.3086 at any hour for a burst pipe, a sewer backup or no heat. See [emergency plumber](/emergency-plumber).",
  },
  {
    q: "Do you replace main shutoff valves in older Warminster homes?",
    a: "Yes. Original gate valves often seize after decades without use, which is a problem the day you need to shut the water off fast. Replacing one with a quarter-turn ball valve is a small job that makes every future emergency easier.",
  },
];

export default function WarminsterPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Bucks County", path: "/service-areas/bucks-county" },
                { name: "Warminster", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Plumber in <span className="text-brand">Warminster</span> and Ivyland
            </h1>
            <p className="text-lead mt-6 max-w-xl text-muted">
              A straight run up Street Road from the shop. Warminster grew fast after World War II, and many of those homes are now on their second
              round of plumbing repairs. We handle all of it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <PhotoFrame
            photo={photos.truckBox}
            aspect="4 / 3.3"
            position="20% 50%"
            priority
            sizes="(min-width: 1024px) 600px, 92vw"
            frameClassName="shadow-[var(--shadow-lift)]"
          />
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="wm-story" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="wm-story" title="A township built in a hurry, now growing older" />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              Warminster changed quickly in the 1950s and 1960s, when the Naval Air Development Center at Johnsville brought jobs and new
              neighborhoods filled in around it. The base has been closed for years and the land has found new uses, but the houses built in that
              boom are still the heart of the township.
            </p>
            <p>
              Houses from that era share a lot: original supply piping that may be galvanized or early copper, sewer laterals under trees that have
              had decades to grow, and heating systems that have been patched more than once. None of that is a problem on its own. It just means
              small issues are worth catching before they become emergencies.
            </p>
            <p>
              Ivyland, the small borough tucked inside the township, has older homes still, and the same attention applies there.
            </p>
          </div>
        </div>
      </section>

      {/* Calls grid */}
      <section aria-labelledby="wm-calls" className="section-y border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading id="wm-calls" title="What Warminster calls us for" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {calls.map((c) => (
              <li key={c.t}>
                <Link href={c.href} className="group block h-full rounded-md border border-line bg-white p-6 transition-colors hover:border-brand">
                  <h3 className="font-display text-h3 font-extrabold text-navy group-hover:text-brand">{c.t}</h3>
                  <p className="mt-2 text-muted">{c.d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Water report note */}
      <section aria-labelledby="wm-water" className="section-y">
        <div className="container-site">
          <div className="flex flex-col gap-5 rounded-md border border-line bg-brand-50 p-7 sm:flex-row sm:p-9">
            <FileText aria-hidden className="size-7 shrink-0 text-brand" strokeWidth={1.8} />
            <div>
              <h2 id="wm-water" className="font-display text-h3 font-extrabold text-navy">
                Questions about your water itself?
              </h2>
              <p className="mt-2 max-w-3xl text-muted">
                Start with the yearly water quality report from your water supplier, which lists what is tested and what was found. Homes on a
                private well should test their own water. A plumber can then help with the plumbing side, like replacing old supply pipe or
                adding a shutoff and space for treatment equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="wm-faq" className="section-y pt-0">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="wm-faq" title="Warminster questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Warminster neighbors, call the shop."
        text="Straight up Street Road from Feasterville-Trevose. Call for anything urgent, or send a request and we will get back to you."
      />

      <section aria-labelledby="wm-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="wm-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Southampton", href: "/service-areas/southampton", blurb: "Between Warminster and the shop." },
                { label: "Montgomery County", href: "/service-areas/montgomery-county", blurb: "Hatboro and Horsham across County Line Road." },
                { label: "Huntingdon Valley", href: "/service-areas/huntingdon-valley", blurb: "A short drive south." },
                { label: "Bucks County", href: "/service-areas/bucks-county", blurb: "Every town we cover in the county." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Warminster, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Warminster, PA", places: ["Ivyland"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
