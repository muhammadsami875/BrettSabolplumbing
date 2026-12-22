import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { business, fullAddress, hours } from "@/content/business";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { LinkIndex } from "@/components/sections/Lists";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/service-areas/feasterville-trevose";
const DESCRIPTION =
  "Your Feasterville-Trevose plumber is down the street on Philmont Avenue. Master Plumber Brett Sabol handles repairs, drains, sewer lines and boilers. 24 hours.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Feasterville-Trevose, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const nearby = ["Lower Southampton", "Trevose", "Somerton", "Bustleton", "Holland", "Churchville", "Huntingdon Valley", "Bensalem"];

const faqs: Faq[] = [
  {
    q: "Where exactly is your shop?",
    a: "At 421 Philmont Ave in Feasterville-Trevose, PA 19053. Office hours are Monday to Friday, 8 am to 5 pm, and weekend work is by appointment. Call ahead if you plan to stop by.",
  },
  {
    q: "Do you cover both Feasterville and Trevose?",
    a: "Yes. Feasterville-Trevose stretches across Lower Southampton and part of Bensalem Township, and we work throughout both, along with Somerton and Bustleton right across the Philadelphia line.",
  },
  {
    q: "Is emergency service available in Feasterville-Trevose?",
    a: "Yes. 24-hour emergency service is available, and being in town means the drive is short. Call 215.666.3086 for a burst pipe, a sewer backup or no heat. See [emergency plumber](/emergency-plumber).",
  },
  {
    q: "Do you work on businesses along Street Road and Bustleton Pike?",
    a: "Yes. Shops, offices and restaurants along the local commercial corridors call us for restroom repairs, grease lines, water heaters and yearly backflow testing. See [commercial plumbing](/commercial).",
  },
];

export default function FeastervilleTrevosePage() {
  return (
    <>
      {/* Hero: the shop card is the centerpiece */}
      <section className="border-b border-line bg-white">
        <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Bucks County", path: "/service-areas/bucks-county" },
                { name: "Feasterville-Trevose", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              The <span className="text-brand">Feasterville-Trevose</span> plumber down the street
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Brett Sabol Plumbing, Heating &amp; Jet Drain Cleaning has its shop right here on Philmont Avenue. When you call from Feasterville or
              Trevose, the crew is minutes away, not across the county.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <div className="self-center rounded-md border border-line bg-surface p-7 sm:p-8">
            <h2 className="font-display text-h3 font-extrabold text-navy">The shop</h2>
            <ul className="mt-5 space-y-4 text-[1.02rem]">
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-brand hover:underline">
                  {fullAddress}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <a href={business.phone.href} className="tabular font-display text-lg font-bold text-navy hover:text-brand">
                  {business.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <a href={`mailto:${business.email}`} className="text-ink hover:text-brand hover:underline">
                  {business.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock3 aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                <span className="text-ink">
                  Mon to Fri, {hours[0].hours}
                  <br />
                  Weekends by appointment. Emergencies 24 hours.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Map, full width */}
      <section aria-labelledby="ft-map" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="ft-map"
            title="Where we are, and who we are close to"
            intro="Philmont Avenue sits near where Bucks County, Montgomery County and Northeast Philadelphia meet, which is why so much of our work is within a few miles of the shop."
          />
          <MapEmbed aspect="16 / 7" className="mt-10" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {nearby.map((n) => (
              <li key={n} className="rounded-sm border border-line px-3 py-1.5 text-sm font-semibold text-navy">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Housing and what we see */}
      <section aria-labelledby="ft-homes" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading
              id="ft-homes"
              title="What local homes need most"
              intro="Most of Feasterville-Trevose was built out in the decades after World War II: single homes, twins and split-levels on tree-lined streets. Plumbing from that era is reaching the age where it starts to ask for attention."
            />
            <dl className="mt-10 border-t border-line">
              {[
                {
                  t: "Sewer laterals and tree roots",
                  d: "Older laterals with joints that roots can work into, under yards with mature trees. Jetting clears them. A broken section gets dug and replaced.",
                  href: "/sewer-line-repair",
                  l: "Sewer line repair",
                },
                {
                  t: "Original galvanized and copper supply lines",
                  d: "Low water pressure, rusty water or pinhole leaks often trace back to supply pipe that has been in the house since it was built.",
                  href: "/leak-detection",
                  l: "Leak detection",
                },
                {
                  t: "Water heaters reaching the end",
                  d: "Tank heaters last roughly 8 to 12 years. Many homes are on their second or third, and some are ready for a tankless upgrade.",
                  href: "/water-heater-repair",
                  l: "Water heater repair",
                },
                {
                  t: "Hot-water boilers",
                  d: "Plenty of homes here still heat with a boiler and baseboard. Pumps, expansion tanks and valves wear before the boiler does.",
                  href: "/boiler-repair",
                  l: "Boiler repair",
                },
              ].map((x) => (
                <div key={x.t} className="border-b border-line py-6">
                  <dt className="font-display text-h3 font-bold text-navy">{x.t}</dt>
                  <dd className="mt-2 text-muted">
                    {x.d}{" "}
                    <Link href={x.href} className="font-semibold text-brand underline underline-offset-4">
                      {x.l}
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <PhotoFrame photo={photos.kenworth} aspect="3 / 4" position="50% 60%" caption sizes="(min-width: 1024px) 400px, 92vw" className="w-full max-w-[25rem] lg:justify-self-end lg:pt-20" />
        </div>
      </section>

      {/* Family */}
      <section aria-labelledby="ft-family" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="ft-family" title="A local, family-owned company" />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              Brett Sabol started as a one-man operation and built the business into a family-owned crew without ever moving it out of the
              neighborhood. He is a Master Plumber, license #43391, backflow certified, with more than 25 years in the trade, and he still leads the
              work today.
            </p>
            <p>
              For neighbors, that means a plumber who will still be here next year when you have a question about the work. It also means the
              trucks you see on Philmont Avenue are the same ones that pull up at your house. Read more{" "}
              <Link href="/about" className="font-semibold text-brand underline underline-offset-4">
                about Brett and the family
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ft-review" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="ft-review" tone="navy" title="What customers say" intro="A real review, quoted exactly." />
          <QuoteBlock id="valentines-day" tone="navy" size="lg" />
        </div>
      </section>

      <section aria-labelledby="ft-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="ft-faq" title="Feasterville-Trevose questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Neighbors in Feasterville-Trevose, call the shop."
        text="We are right here on Philmont Avenue. Call for anything urgent, or send a request and the office will get back to you."
      />

      <section aria-labelledby="ft-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="ft-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns we serve
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Bensalem", href: "/service-areas/bensalem", blurb: "Just south and east of the shop." },
                { label: "Southampton", href: "/service-areas/southampton", blurb: "Upper Southampton, next door." },
                { label: "Huntingdon Valley", href: "/service-areas/huntingdon-valley", blurb: "Across County Line Road in Montgomery County." },
                { label: "Northeast Philadelphia", href: "/service-areas/philadelphia", blurb: "Somerton and Bustleton, a few minutes away." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Feasterville-Trevose, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Feasterville-Trevose, PA", places: ["Lower Southampton", "Trevose"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
