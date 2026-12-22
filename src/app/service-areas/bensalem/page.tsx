import type { Metadata } from "next";
import Link from "next/link";
import { Building, Building2, House, MapPin } from "lucide-react";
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

const PATH = "/service-areas/bensalem";
const DESCRIPTION =
  "Plumber in Bensalem, PA for homes, condos and businesses. Sewer lines, water heaters, drain jetting and backflow testing from Master Plumber Brett Sabol.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Bensalem, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const neighborhoods = ["Trevose", "Cornwells Heights", "Andalusia", "Eddington", "Oakford", "Neshaminy area", "Street Road corridor", "Route 1 corridor"];

const faqs: Faq[] = [
  {
    q: "Which parts of Bensalem do you serve?",
    a: "All of Bensalem Township, from Trevose near our shop to Cornwells Heights, Andalusia and Eddington along the river side. If you are anywhere in the township, we cover it.",
  },
  {
    q: "Do you work in condos and apartment buildings?",
    a: "Yes. We work for individual owners inside their units and for associations and property managers on the shared plumbing: main lines, risers, common water heaters and backflow devices. Shared lines often need the manager's go-ahead, so tell us who manages the building when you call.",
  },
  {
    q: "Can you test backflow preventers for Bensalem businesses?",
    a: "Yes. Brett Sabol is backflow certified. Restaurants, offices and shops along Street Road and Route 1 typically need yearly tests, and the results are written up for your water supplier. See [backflow testing](/backflow-testing).",
  },
  {
    q: "Is emergency service available in Bensalem?",
    a: "Yes. 24-hour emergency service is available, and the shop is right next door in Feasterville-Trevose. Call 215.666.3086.",
  },
  {
    q: "My townhouse water heater is in a closet. Can it be replaced there?",
    a: "Usually, yes. Many Bensalem townhouses and condos keep the water heater in a closet or utility room on the main floor. A replacement goes in the same spot with a drain pan where it fits, and venting is checked on gas units. If space is very tight, a tankless unit on the wall can free it up. See [water heater repair](/water-heater-repair).",
  },
  {
    q: "Water is leaking through my ceiling from the unit above. What do I do?",
    a: "Let your neighbor and your building manager know right away, and catch the water where you can. The leak has to be stopped at its source in the unit above. Once access is arranged, we find where it is coming from and repair it. See [leak detection](/leak-detection).",
  },
];

export default function BensalemPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
          <PhotoFrame
            photo={photos.sewerDig}
            aspect="4 / 4.4"
            priority
            sizes="(min-width: 1024px) 460px, 92vw"
            frameClassName="shadow-[var(--shadow-lift)]"
            className="order-2 mx-auto w-full max-w-[28rem] lg:order-1 lg:ml-0"
          />
          <div className="order-1 lg:order-2">
            <Breadcrumbs
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Bucks County", path: "/service-areas/bucks-county" },
                { name: "Bensalem", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Plumber in <span className="text-brand">Bensalem</span> for homes, condos and businesses
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Bensalem is one of the busiest townships in Bucks County, with single homes, apartment communities and a long run of businesses along
              Street Road and Route 1. Our shop is right next door in Feasterville-Trevose.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Three property types */}
      <section aria-labelledby="bs-types" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="bs-types"
            title="Every kind of property in the township"
            intro="Bensalem mixes housing from the 1950s onward with newer communities and plenty of commercial space. The plumbing problems differ with each."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-3">
            {[
              {
                icon: House,
                t: "Single homes and twins",
                items: ["Sewer laterals with root intrusion", "Water heater and boiler repairs", "Leaks, fixtures and toilets", "Water and sewer line digs"],
                link: { href: "/residential-plumbing", l: "Residential plumbing" },
              },
              {
                icon: Building,
                t: "Condos and apartments",
                items: ["Clogs in shared stacks and mains", "Unit water heaters", "Leaks between floors", "Work coordinated with management"],
                link: { href: "/leak-detection", l: "Leak detection" },
              },
              {
                icon: Building2,
                t: "Businesses",
                items: ["Grease line jetting for restaurants", "Restroom repairs", "High-capacity hot water", "Yearly backflow testing"],
                link: { href: "/restaurant-plumbing", l: "Restaurant plumbing" },
              },
            ].map(({ icon: Icon, t, items, link }) => (
              <div key={t} className="bg-white p-8">
                <Icon aria-hidden className="size-7 text-brand" strokeWidth={1.8} />
                <h3 className="mt-4 font-display text-h3 font-extrabold text-navy">{t}</h3>
                <CheckList className="mt-5" items={items} />
                <Link href={link.href} className="mt-6 inline-block font-semibold text-brand underline underline-offset-4">
                  {link.l}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section aria-labelledby="bs-areas" className="section-y border-y border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="bs-areas" title="Across all of Bensalem" intro="From the Philadelphia line at Poquessing Creek to the Neshaminy and the Delaware." />
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
            {neighborhoods.map((n) => (
              <li key={n} className="flex items-center gap-2 font-semibold text-navy">
                <MapPin aria-hidden className="size-4 shrink-0 text-brand" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sewer focus */}
      <section aria-labelledby="bs-sewer" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="bs-sewer"
            title="Sewer and drain work, start to finish"
            intro="The calls we get most from Bensalem homeowners involve the main sewer line: slow drains, a gurgling toilet, water at the floor drain."
          />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              Most of the time, the line just needs clearing. Roots and grease come out with{" "}
              <Link href="/jet-drain-cleaning" className="font-semibold text-brand underline underline-offset-4">
                jet drain cleaning
              </Link>
              , which scours the pipe instead of punching a hole through the blockage.
            </p>
            <p>
              When a section of pipe has cracked or collapsed, the crew digs to it, replaces it with new pipe in a braced excavation like the one in
              the photo, and restores the lawn, driveway or sidewalk afterwards. One company handles the whole job. See{" "}
              <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                sewer line repair
              </Link>
              .
            </p>
            <p>
              Water already coming up the basement drain? Go straight to{" "}
              <Link href="/sewer-backup" className="font-semibold text-brand underline underline-offset-4">
                sewer backups
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="bs-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="bs-faq" title="Bensalem questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Plumbing problem in Bensalem? Call next door."
        text="The shop is minutes away in Feasterville-Trevose. Call for anything urgent, or send a request and we will get back to you."
      />

      <section aria-labelledby="bs-related" className="section-y">
        <div className="container-site">
          <h2 id="bs-related" className="text-h2 font-extrabold wide text-navy">
            Nearby
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Feasterville-Trevose", href: "/service-areas/feasterville-trevose", blurb: "Where the shop is." },
                { label: "Langhorne", href: "/service-areas/langhorne", blurb: "Across the Neshaminy." },
                { label: "Levittown", href: "/service-areas/levittown", blurb: "Lower Bucks slab homes." },
                { label: "Bucks County", href: "/service-areas/bucks-county", blurb: "Every town we cover in the county." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Bensalem, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Bensalem, PA", places: ["Trevose", "Cornwells Heights", "Andalusia", "Eddington", "Oakford"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
