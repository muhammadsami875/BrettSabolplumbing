import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Navigation } from "lucide-react";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/service-areas/huntingdon-valley";
const DESCRIPTION =
  "Plumber in Huntingdon Valley, PA, just across County Line Road from our shop. Boilers, radiators, water heaters, sewer lines and repairs for Lower Moreland homes.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Huntingdon Valley, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const faqs: Faq[] = [
  {
    q: "Which parts of Huntingdon Valley do you cover?",
    a: "All of it: Lower Moreland Township, Bethayres, and the Huntingdon Valley addresses that fall in Abington and Upper Moreland Townships. Bryn Athyn is right next door, and we work there too.",
  },
  {
    q: "Do you work on older homes with radiators?",
    a: "Yes. Hot-water radiators and baseboard fed by a boiler are common in Huntingdon Valley. We repair boilers, circulators, expansion tanks and the piping to the radiators. See [boiler repair](/boiler-repair).",
  },
  {
    q: "How far is Huntingdon Valley from your shop?",
    a: "Just across County Line Road from Feasterville-Trevose. It is one of the closest parts of Montgomery County to us, which keeps response times short.",
  },
  {
    q: "Can you replace a water heater in a finished basement?",
    a: "Yes. We protect the space, drain and remove the old heater, and set the new one with proper connections and a drain pan where it makes sense. See [water heater repair](/water-heater-repair).",
  },
];

export default function HuntingdonValleyPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Montgomery County", path: "/service-areas/montgomery-county" },
                { name: "Huntingdon Valley", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Plumber in <span className="text-brand">Huntingdon Valley</span>, right across County Line Road
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Our shop in Feasterville-Trevose is a few minutes from Lower Moreland. Older stone houses, mid-century homes and newer builds all get
              the same Master Plumber attention.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <aside aria-label="Getting here" className="self-center rounded-md bg-navy p-7 text-on-navy">
            <Navigation aria-hidden className="size-7 text-sky" strokeWidth={1.8} />
            <p className="mt-4 font-display text-h3 font-extrabold text-white">Minutes from the shop</p>
            <p className="mt-2">
              From Philmont Avenue, across County Line Road and into Lower Moreland. One of the closest parts of Montgomery County to us.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              {["Lower Moreland", "Bethayres", "Bryn Athyn", "Pennypack area"].map((p) => (
                <li key={p} className="rounded-sm border border-white/25 px-2.5 py-1 font-semibold text-white">
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Homes, three eras */}
      <section aria-labelledby="hv-homes" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="hv-homes"
            title="Three eras of houses, three sets of plumbing"
            intro="Huntingdon Valley grew over a long stretch of time. The age of your house says a lot about what is behind the walls."
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-3">
            {[
              {
                era: "Older stone and farmhouse homes",
                d: "Cast iron drains, hot-water radiators fed by a boiler, and supply lines that have been replaced in pieces over the years. Repairs often mean connecting old materials to new ones properly.",
              },
              {
                era: "Mid-century neighborhoods",
                d: "Copper or galvanized supply, cast iron or clay sewer laterals under mature trees, and boilers with baseboard. This is where root clogs and tired water heaters come from.",
              },
              {
                era: "Newer and renovated homes",
                d: "PEX supply, tankless water heaters and radiant floors in kitchens and baths. Fewer problems, but more equipment that benefits from regular service.",
              },
            ].map((x) => (
              <li key={x.era} className="bg-white p-8">
                <h3 className="font-display text-h3 font-extrabold text-navy">{x.era}</h3>
                <p className="mt-3 text-muted">{x.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Heat focus on navy */}
      <section aria-labelledby="hv-heat" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="hv-heat"
            tone="navy"
            title="Radiators, baseboard and the boiler behind them"
            intro="Hot-water heat is common here, and it lasts for generations when it is looked after."
          />
          <div className="space-y-4 text-on-navy">
            <p>
              Cold radiators at the top usually mean trapped air. A relief valve that drips points to pressure problems, often a waterlogged
              expansion tank. Banging pipes and cold zones have their own usual causes. Each one is a fixable part, not a reason to replace the
              whole system.
            </p>
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/boiler-repair" className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4">
                Boiler repair <ArrowRight aria-hidden className="size-4" />
              </Link>
              <Link href="/radiant-heating" className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4">
                Radiant heating <ArrowRight aria-hidden className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Underground work with photo strip */}
      <section aria-labelledby="hv-dig" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="hv-dig"
              title="Big yards, long sewer laterals"
              intro="Larger lots mean longer runs to the street, and more trees along the way. When a lateral needs replacing, the crew digs, replaces and restores."
            />
            <p className="mt-6 text-muted">
              Many slow main lines only need clearing. See{" "}
              <Link href="/jet-drain-cleaning" className="font-semibold text-brand underline underline-offset-4">
                jet drain cleaning
              </Link>{" "}
              first, and{" "}
              <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                sewer line repair
              </Link>{" "}
              when the pipe itself is broken.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3 self-start">
            {(["thumbBackhoe", "thumbShoring", "thumbTrench"] as const).map((k) => (
              <li key={k}>
                <figure>
                  <div className="overflow-hidden rounded-md bg-surface ring-1 ring-line">
                    <Image src={photos[k].src} alt={photos[k].alt} sizes="240px" placeholder="blur" className="block h-auto w-full" />
                  </div>
                  <figcaption className="mt-2 text-sm text-subtle">{photos[k].caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hv-review" className="section-y border-y border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="hv-review" title="In a customer's words" />
          <QuoteBlock id="second-opinion-sewer" />
        </div>
      </section>

      <section aria-labelledby="hv-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="hv-faq" title="Huntingdon Valley questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Huntingdon Valley, we are just across the line."
        text="Call for anything urgent, or send a request with what is going on and we will get back to you as soon as possible."
      />

      <section aria-labelledby="hv-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="hv-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Abington", href: "/service-areas/abington", blurb: "Roslyn, Willow Grove and the older neighborhoods." },
                { label: "Feasterville-Trevose", href: "/service-areas/feasterville-trevose", blurb: "Home of the shop." },
                { label: "Southampton", href: "/service-areas/southampton", blurb: "Across County Line Road in Bucks." },
                { label: "Montgomery County", href: "/service-areas/montgomery-county", blurb: "Every Montgomery County town we cover." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Huntingdon Valley, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Huntingdon Valley, PA", places: ["Lower Moreland Township", "Bethayres", "Bryn Athyn"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
