import type { Metadata } from "next";
import Image from "next/image";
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

const PATH = "/service-areas/levittown";
const DESCRIPTION =
  "Plumber in Levittown, PA who knows slab homes. Radiant heat leaks, water heaters, sewer laterals and drains in Bristol, Falls and Middletown Townships.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Levittown, PA | Slab Home Plumbing | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const issues = [
  {
    t: "Radiant heat in the slab",
    d: "Many original houses were heated by copper tubing poured into the concrete floor. After decades in the slab, that copper can leak. A system that keeps losing pressure, or a warm damp spot on the floor, are the signs.",
    href: "/radiant-heating",
    l: "Radiant heating",
  },
  {
    t: "No basement to work from",
    d: "On a slab, the water heater, boiler and main shutoff live in a utility room on the main floor. Leaks there go straight onto finished floors, so small drips are worth fixing early.",
    href: "/water-heater-repair",
    l: "Water heater repair",
  },
  {
    t: "Sewer laterals under mature trees",
    d: "Seventy years of tree growth along Levittown's streets means roots, and roots find the joints in older sewer laterals. Jetting clears them. Broken sections get replaced.",
    href: "/jet-drain-cleaning",
    l: "Jet drain cleaning",
  },
  {
    t: "Supply lines in the floor and walls",
    d: "With no basement, some supply piping runs through the slab or the walls. Finding a leak takes more care, and the repair is often rerouting rather than digging up the floor.",
    href: "/leak-detection",
    l: "Leak detection",
  },
];

const faqs: Faq[] = [
  {
    q: "Which townships does Levittown include?",
    a: "Levittown is spread across Bristol Township, Falls Township, Middletown Township and Tullytown Borough. We work in all of them.",
  },
  {
    q: "My radiant slab heat keeps losing pressure. What are my options?",
    a: "First, find out where the water is going. Sometimes the leak is in the boiler piping, which is a simple repair. If it is in the slab, a reachable leak can sometimes be repaired. If the tubing is failing in several places, many owners close off the slab loops and switch to baseboard heat. Our guide on [why a boiler loses pressure](/blog/why-is-my-boiler-losing-pressure) explains the first steps.",
  },
  {
    q: "Where is the main water shutoff in a Levittown house?",
    a: "Usually in the utility room near the water heater and boiler, where the line comes up through the slab. If yours has been moved during a renovation, call and we will help you find it before you need it in a hurry.",
  },
  {
    q: "Can you replace the water heater in a small utility room?",
    a: "Yes. Space is tight in many slab homes, which is one reason tankless heaters are popular here. A tank heater can also be swapped in the same spot. See [tankless water heaters](/tankless-water-heaters).",
  },
];

export default function LevittownPage() {
  return (
    <>
      {/* Typographic hero with a fact column */}
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { name: "Service Areas", path: "/service-areas" },
              { name: "Bucks County", path: "/service-areas/bucks-county" },
              { name: "Levittown", path: PATH },
            ]}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div>
              <h1 className="text-hero font-black leading-[0.98] wide text-navy">
                Levittown <span className="text-brand">slab home</span> plumbing
              </h1>
              <p className="text-lead mt-7 max-w-2xl text-muted">
                Levittown&apos;s houses were built fast, built alike and built on concrete slabs, and seventy years on they share the same plumbing
                quirks. We know where the shutoff is, where the heat runs and what tends to leak.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CallButton />
                <ButtonLink href="/contact#quote" variant="outline" size="lg">
                  Request a quote
                </ButtonLink>
              </div>
            </div>
            <dl className="self-end border-l-[3px] border-brand pl-6">
              {[
                ["Built", "1950s, by Levitt and Sons"],
                ["Foundation", "Concrete slab, no basement"],
                ["Original heat", "Radiant copper in the slab"],
                ["Townships", "Bristol, Falls, Middletown, Tullytown"],
              ].map(([k, v]) => (
                <div key={k} className="py-2.5">
                  <dt className="text-sm font-semibold text-subtle">{k}</dt>
                  <dd className="font-display text-lg font-bold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Issues as alternating rows */}
      <section aria-labelledby="lv-issues" className="section-y">
        <div className="container-site">
          <SectionHeading id="lv-issues" title="What slab homes ask of a plumber" intro="Four things come up again and again in Levittown houses." />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {issues.map((x, i) => (
              <div key={x.t} className="grid gap-4 py-8 md:grid-cols-[4rem_1fr_1.4fr_auto] md:items-baseline md:gap-8">
                <span aria-hidden className="tabular font-display text-2xl font-black text-line-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-h3 font-extrabold text-navy">{x.t}</h3>
                <p className="text-muted">{x.d}</p>
                <Link href={x.href} className="whitespace-nowrap text-sm font-semibold text-brand underline underline-offset-4">
                  {x.l}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heat photo + explanation */}
      <section aria-labelledby="lv-heat" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              id="lv-heat"
              title="Keeping the heat in the floor, or moving it out"
              intro="If the original slab heat still works, it can be kept running. If it does not, there are good ways forward."
            />
            <div className="measure mt-7 space-y-4 text-[1.06rem] text-muted">
              <p>
                A healthy slab system is quiet and even, and many owners love it. Keeping it healthy means steady pressure, a working expansion tank,
                a circulator in good shape and no air in the loops, the same things any{" "}
                <Link href="/boiler-repair" className="font-semibold text-brand underline underline-offset-4">
                  hot-water boiler
                </Link>{" "}
                needs.
              </p>
              <p>
                When the slab tubing has failed, the usual answer is to isolate those loops and heat the rooms with baseboard fed from the same
                boiler, or a new one. The decision comes after a proper look, not before.
              </p>
            </div>
          </div>
          <PhotoFrame photo={photos.radiant} aspect="4 / 5" position="70% 40%" caption sizes="(min-width: 1024px) 400px, 92vw" className="w-full max-w-[25rem] lg:justify-self-end" />
        </div>
      </section>

      {/* Sewer photo strip */}
      <section aria-labelledby="lv-sewer" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            id="lv-sewer"
            title="Under the lawn: laterals and water lines"
            intro="The lines between the house and the street are the other half of Levittown plumbing. Roots, settling and age all show up here."
          />
          <div>
            <ul className="grid grid-cols-3 gap-3">
              {(["thumbStump", "thumbShoring", "thumbPvcTruck"] as const).map((k) => (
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
            <p className="mt-6 text-muted">
              From clearing roots to replacing a broken section and restoring the yard, see{" "}
              <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                sewer line repair
              </Link>{" "}
              and{" "}
              <Link href="/water-line-replacement" className="font-semibold text-brand underline underline-offset-4">
                water line replacement
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="lv-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="lv-faq" title="Levittown questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Levittown homeowners, call the shop."
        text="Slab leaks, no heat, a tired water heater or a slow main line. Call for anything urgent, or send a request and we will get back to you."
      />

      <section aria-labelledby="lv-related" className="section-y">
        <div className="container-site">
          <h2 id="lv-related" className="text-h2 font-extrabold wide text-navy">
            Nearby and related
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Langhorne", href: "/service-areas/langhorne", blurb: "Just north, with much older homes." },
                { label: "Bensalem", href: "/service-areas/bensalem", blurb: "Down Route 13 and across the creek." },
                { label: "Radiant Heating", href: "/radiant-heating", blurb: "Slab and floor heat repair." },
                { label: "Bucks County", href: "/service-areas/bucks-county", blurb: "Every town we cover in the county." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Levittown, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Levittown, PA", places: ["Bristol Township", "Falls Township", "Middletown Township", "Tullytown"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
