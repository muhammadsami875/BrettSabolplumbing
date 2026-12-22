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
import { CheckList, LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/tankless-water-heaters";
const DESCRIPTION =
  "Thinking about a tankless water heater? Master Plumber Brett Sabol installs, services and descales tankless units for homes and businesses in Bucks County.";

export const metadata: Metadata = pageMetadata({
  title: "Tankless Water Heater Installation | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const compare = [
  { row: "How it heats", tank: "Keeps a full tank hot around the clock", tankless: "Heats water only while a faucet is open" },
  { row: "Hot water supply", tank: "Runs out when the tank is used up", tankless: "Continuous, up to the unit's flow rate" },
  { row: "Space", tank: "A large cylinder on the floor", tankless: "A cabinet about the size of a suitcase, on the wall" },
  { row: "Upfront cost", tank: "Lower", tankless: "Higher, and more if gas or venting must change" },
  { row: "Standby heat loss", tank: "Some heat lost from the tank all day", tankless: "None while idle" },
  { row: "Maintenance", tank: "Flush sediment, check the anode rod", tankless: "Descale the heat exchanger, clean the inlet filter" },
];

const faqs: Faq[] = [
  {
    q: "Will a tankless heater give me endless hot water?",
    a: "It will not run out the way a tank does, but it has a limit on how much it can heat at once. Run three showers and the dishwasher together on a unit sized for two showers, and the water will cool. Sizing for how your household actually uses water is what matters.",
  },
  {
    q: "Why is a tankless heater harder to size in winter?",
    a: "Incoming water is much colder in January than in July, so the unit has to raise the temperature further. The same heater delivers fewer gallons per minute of hot water in winter. We size for the coldest months, not the mildest.",
  },
  {
    q: "Do I need a bigger gas line for tankless?",
    a: "Often, yes. Gas tankless units can draw far more gas at full fire than a tank heater. Many homes need a larger gas line or a new vent run, which is part of the cost to plan for.",
  },
  {
    q: "How often does a tankless heater need maintenance?",
    a: "Plan on flushing and descaling the heat exchanger about once a year, more often with hard water. Scale buildup is the main reason tankless units lose performance or throw error codes.",
  },
  {
    q: "Is tankless right for every house?",
    a: "No. For some homes a good tank heater is the better value. Our guide [tank or tankless: which fits your home](/blog/tank-or-tankless-water-heater) walks through the trade-offs plainly.",
  },
];

export default function TanklessPage() {
  return (
    <>
      {/* Wide photo first, then heading and lead in two columns */}
      <section className="border-b border-line bg-white">
        <div className="container-site pt-8 sm:pt-10">
          <Breadcrumbs
            items={[
              { name: "Heating", path: "/heating" },
              { name: "Tankless Water Heaters", path: PATH },
            ]}
          />
          <PhotoFrame
            photo={photos.heaterRoom}
            aspect="16 / 7"
            position="50% 40%"
            priority
            sizes="(min-width: 1280px) 1248px, 96vw"
            className="mt-6"
            frameClassName="shadow-[var(--shadow-card)]"
          />
          <p className="mt-3 text-sm text-subtle">Wall-mounted tankless units piped with two storage tanks in a commercial basement.</p>
        </div>
        <div className="container-site grid gap-8 py-10 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:py-14">
          <h1 className="text-display font-black wide text-navy">
            Tankless water heater <span className="text-brand">installation</span> and service
          </h1>
          <div>
            <p className="text-lead text-muted">
              On-demand hot water, no tank to run dry, and a lot more room in the basement. Installed by a Master Plumber who sizes it for your
              winters, your gas line and how your household really uses hot water.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Ask about tankless
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="tl-compare" className="section-y">
        <div className="container-site">
          <SectionHeading id="tl-compare" title="Tank and tankless, side by side" intro="Neither one is better for everyone. Here is how they actually differ." />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Comparison of tank and tankless water heaters</caption>
              <thead>
                <tr>
                  <td className="w-[22%]" />
                  <th scope="col" className="border-b-2 border-line-strong px-5 pb-4 font-display text-h3 font-extrabold text-navy">
                    Tank
                  </th>
                  <th scope="col" className="border-b-2 border-brand bg-brand-50 px-5 pb-4 pt-4 font-display text-h3 font-extrabold text-brand">
                    Tankless
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.row} className="align-top">
                    <th scope="row" className="border-b border-line py-5 pr-5 font-semibold text-ink">
                      {c.row}
                    </th>
                    <td className="border-b border-line px-5 py-5 text-muted">{c.tank}</td>
                    <td className="border-b border-line bg-brand-50 px-5 py-5 text-ink">{c.tankless}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fit checklist and sizing */}
      <section aria-labelledby="tl-fit" className="section-y border-y border-line bg-surface">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="tl-fit" title="What decides whether it fits your home" />
            <CheckList
              className="mt-9"
              items={[
                "Gas line size from the meter to where the unit will hang",
                "A venting route to an outside wall or the roof",
                "How many fixtures run hot water at the same time",
                "Water hardness, which drives how often it needs descaling",
                "A wall with room for service clearances around the cabinet",
                "Electrical supply for the unit's controls and fan",
              ]}
            />
          </div>
          <div>
            <h2 className="text-h2 font-extrabold wide text-navy">Sized for January, not July</h2>
            <div className="measure mt-6 space-y-4 text-[1.06rem] text-muted">
              <p>
                A tankless heater is rated by how many gallons per minute it can heat by a given number of degrees. In the middle of a Pennsylvania
                winter, water comes into the house much colder than in summer, so the unit has to work harder to reach the same shower temperature.
              </p>
              <p>
                That means a unit that feels oversized in August can be just right in February. Sizing starts with your coldest incoming water and
                the fixtures you expect to run together, then adds a little headroom.
              </p>
              <p>
                If a tankless unit does not suit your house, a well-chosen tank heater is a good answer too. See{" "}
                <Link href="/water-heater-repair" className="font-semibold text-brand underline underline-offset-4">
                  water heater repair and replacement
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial */}
      <section aria-labelledby="tl-commercial" className="on-navy section-y bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <SectionHeading
            id="tl-commercial"
            tone="navy"
            title="High-capacity hot water for buildings"
            intro="Restaurants, multi-unit properties and facilities often pair several tankless units with storage tanks, like the system in the photo above. The tanks cover sudden peaks and the tankless units keep up with steady demand."
          />
          <div className="space-y-4 text-on-navy">
            <p>
              We install and service these systems for commercial customers across Bucks County, Montgomery County and Philadelphia. When a
              building runs on hot water, the system has to be piped so one unit can be serviced while the others carry the load.
            </p>
            <p>
              <Link href="/commercial" className="font-semibold text-white underline underline-offset-4">
                Commercial plumbing
              </Link>{" "}
              and{" "}
              <Link href="/restaurant-plumbing" className="font-semibold text-white underline underline-offset-4">
                restaurant plumbing
              </Link>{" "}
              cover the rest of what these buildings need.
            </p>
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section aria-labelledby="tl-care" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="tl-care" title="Keeping a tankless unit healthy" intro="A little yearly attention is the difference between a heater that lasts and one that throws error codes." />
          <dl className="grid gap-x-10 sm:grid-cols-3">
            {[
              { t: "Descale", d: "Flush a descaling solution through the heat exchanger to remove mineral buildup." },
              { t: "Clean the filter", d: "The small inlet screen catches grit that would otherwise restrict flow." },
              { t: "Check the venting", d: "Make sure intake and exhaust are clear, sealed and pitched correctly." },
            ].map((x) => (
              <div key={x.t} className="border-t-[3px] border-brand py-5">
                <dt className="font-display text-h3 font-bold text-navy">{x.t}</dt>
                <dd className="mt-2 text-muted">{x.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="tl-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="tl-faq" title="Tankless questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Ready to look at tankless?"
        text="Send a request with the size and fuel of your current heater and how many bathrooms you have. We will tell you whether tankless makes sense and what it involves."
      />

      <section aria-labelledby="tl-related" className="section-y">
        <div className="container-site">
          <h2 id="tl-related" className="text-h2 font-extrabold wide text-navy">
            Hot water and heat
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Tank or tankless: which fits your home?", href: "/blog/tank-or-tankless-water-heater", blurb: "The full comparison guide." },
                { label: "Water Heater Repair", href: "/water-heater-repair", blurb: "Repairs and tank replacements." },
                { label: "Boiler Repair", href: "/boiler-repair", blurb: "Hot-water heat for the house." },
                { label: "Heating", href: "/heating", blurb: "Everything on the heating side." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Tankless Water Heater Installation and Service",
            serviceType: "Tankless water heater installation",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Tankless water heater installation", "Tankless descaling and maintenance", "Tank to tankless conversion", "Commercial tankless systems"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
