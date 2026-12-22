import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Zap } from "lucide-react";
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

const PATH = "/water-heater-repair";
const DESCRIPTION =
  "No hot water, a leaking tank or a heater that rumbles? Brett Sabol Plumbing repairs and replaces gas and electric water heaters in Bucks County and Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "Water Heater Repair and Replacement | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const symptoms = [
  { s: "No hot water at all", c: "Gas: pilot or burner not lighting, or a failed gas valve. Electric: a tripped breaker, thermostat or element.", v: "Usually a repair" },
  { s: "Hot water runs out fast", c: "A failed lower element on an electric heater, sediment taking up space in the tank, or a broken dip tube.", v: "Usually a repair" },
  { s: "Rumbling or popping", c: "Sediment on the bottom of the tank, with water trapped under it boiling as the burner fires.", v: "Flush if caught early" },
  { s: "Rusty hot water", c: "The anode rod is used up and the tank lining has started to corrode.", v: "Often time to replace" },
  { s: "Water around the base", c: "A drip from the relief valve or a fitting can be repaired. Water from the tank itself cannot.", v: "Depends on the source" },
  { s: "Rotten egg smell", c: "Bacteria reacting with the anode rod, more common on well water. If it smells like gas instead, leave the house and call the gas utility.", v: "Usually a repair" },
];

const faqs: Faq[] = [
  {
    q: "How long does a tank water heater last?",
    a: "Most tank water heaters last somewhere around 8 to 12 years. Hard water, a lack of flushing and a used-up anode rod shorten that. The manufacture date is usually on the label or coded into the serial number. Our guide on [how long water heaters last](/blog/how-long-does-a-water-heater-last) explains how to read it.",
  },
  {
    q: "My water heater is leaking. What should I do first?",
    a: "Close the cold water valve on the pipe at the top of the heater. Turn the gas control to off, or switch off the breaker for an electric unit. Then call. If the leak is from the tank body, the heater will need replacing.",
  },
  {
    q: "Is it worth repairing an older water heater?",
    a: "A thermostat, element, valve or thermocouple on a heater a few years old is almost always worth replacing. On a heater past ten years old with a rusty tank, money is usually better spent on a new one.",
  },
  {
    q: "Can I switch to a tankless water heater?",
    a: "Often, yes. It depends on your gas line size, venting and how much hot water you use at once. See [tankless water heaters](/tankless-water-heaters) for what is involved.",
  },
  {
    q: "Do you remove the old water heater?",
    a: "Yes. The old heater is drained, disconnected and taken away as part of a replacement.",
  },
];

export default function WaterHeaterRepairPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Heating", path: "/heating" },
                { name: "Water Heater Repair", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Water heater repair and <span className="text-red">replacement</span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Gas or electric, 40 gallons or 80. We figure out why the hot water stopped, repair what is worth repairing, and replace the heater
              when the tank itself has had it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Get a replacement quote
              </ButtonLink>
            </div>
            <p className="mt-8 max-w-xl border-l-[3px] border-brand pl-5 text-muted">
              <strong className="font-semibold text-ink">Quick check before you call:</strong> find the label on the side of the tank. The
              manufacture date, or the first digits of the serial number, tell you roughly how old it is.
            </p>
          </div>
          <PhotoFrame
            photo={photos.homeWaterHeater}
            aspect="3 / 4"
            priority
            sizes="(min-width: 1024px) 420px, 92vw"
            frameClassName="shadow-[var(--shadow-lift)]"
            className="mx-auto w-full max-w-[24rem] lg:mr-0"
          />
        </div>
      </section>

      {/* Symptom table */}
      <section aria-labelledby="wh-symptoms" className="section-y">
        <div className="container-site">
          <SectionHeading id="wh-symptoms" title="What it is doing, and what that usually means" />
          <div className="mt-12 overflow-x-auto rounded-md border border-line">
            <table className="w-full min-w-[44rem] text-left">
              <caption className="sr-only">Water heater symptoms, causes and whether to repair or replace</caption>
              <thead className="bg-navy text-sm text-white">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-bold">Symptom</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">Likely cause</th>
                  <th scope="col" className="px-6 py-3.5 font-bold">Repair or replace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {symptoms.map((x, i) => (
                  <tr key={x.s} className={`align-top ${i % 2 ? "bg-surface" : "bg-white"}`}>
                    <th scope="row" className="px-6 py-5 font-display text-lg font-bold text-navy">{x.s}</th>
                    <td className="px-6 py-5 text-muted">{x.c}</td>
                    <td className="whitespace-nowrap px-6 py-5 font-semibold text-ink">{x.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Lifespan bar */}
      <section aria-labelledby="wh-age" className="section-y border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            id="wh-age"
            title="Age matters more than anything else"
            intro="A rough guide for a typical tank heater. Water quality and maintenance push these numbers in either direction."
          />
          <div className="mt-12" role="img" aria-label="Water heater age guide: up to about 6 years repair almost always makes sense, 6 to 10 years weigh the repair against the age, 10 years and older plan on replacement.">
            <div className="grid grid-cols-[6fr_4fr_3fr] overflow-hidden rounded-md text-sm font-bold">
              <div className="bg-brand px-4 py-3 text-white">0 to 6 years</div>
              <div className="bg-navy-700 px-4 py-3 text-white">6 to 10 years</div>
              <div className="bg-red px-4 py-3 text-white">10 years and up</div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <p className="text-muted">
                <strong className="block font-display text-lg text-navy">Repair it</strong>
                Parts like elements, thermostats and valves are worth replacing. The tank has plenty of life left.
              </p>
              <p className="text-muted">
                <strong className="block font-display text-lg text-navy">Weigh it up</strong>
                A small repair is usually fine. A large one, or a second one in a year, starts pointing toward replacement.
              </p>
              <p className="text-muted">
                <strong className="block font-display text-lg text-navy">Plan the replacement</strong>
                Replacing on your schedule beats a cold shower and a wet basement on a holiday weekend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gas or electric */}
      <section aria-labelledby="wh-types" className="section-y">
        <div className="container-site">
          <SectionHeading id="wh-types" title="Gas and electric heaters fail differently" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-2">
            <div className="bg-white p-8">
              <Flame aria-hidden className="size-7 text-red" strokeWidth={1.8} />
              <h3 className="mt-4 font-display text-h3 font-extrabold text-navy">Gas water heaters</h3>
              <p className="mt-3 text-muted">
                Heat from a burner under the tank, vented up a flue. Common repairs are the thermocouple or flame sensor, the gas control valve and
                the burner assembly. Venting has to be right, so a gas heater should never be swapped without checking the flue.
              </p>
            </div>
            <div className="bg-white p-8">
              <Zap aria-hidden className="size-7 text-brand" strokeWidth={1.8} />
              <h3 className="mt-4 font-display text-h3 font-extrabold text-navy">Electric water heaters</h3>
              <p className="mt-3 text-muted">
                Two heating elements inside the tank, each with its own thermostat. When hot water runs out fast, the lower element is the usual
                suspect. Elements and thermostats are inexpensive parts, which keeps most electric repairs simple.
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-muted">
            For buildings that need far more hot water than a home, see{" "}
            <Link href="/tankless-water-heaters" className="font-semibold text-brand underline underline-offset-4">
              tankless and high-capacity systems
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Replacement day */}
      <section aria-labelledby="wh-day" className="on-navy section-y bg-navy">
        <div className="container-site">
          <SectionHeading id="wh-day" tone="navy" title="What replacement day looks like" />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Shut down and drain", d: "Power or gas off, water off, and the old tank drained through a hose." },
              { t: "Out with the old", d: "Disconnected and carried out. It leaves with the crew." },
              { t: "In with the new", d: "Set level, piped with new connectors, valves and a properly piped relief line." },
              { t: "Fill, fire and check", d: "Filled before power or gas goes on, then checked for leaks, venting and temperature." },
            ].map((s, i) => (
              <li key={s.t} className="rounded-md border border-white/15 bg-navy-800 p-6">
                <span aria-hidden className="tabular font-display text-sm font-black text-sky">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 font-display text-h3 font-bold text-white">{s.t}</h3>
                <p className="mt-2 text-on-navy">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="wh-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="wh-faq" title="Water heater questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Cold shower this morning? Call the shop."
        text="For no hot water or a leaking tank, call. For a planned replacement, send a request with the size and type of heater you have now."
      />

      <section aria-labelledby="wh-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="wh-related" className="text-h2 font-extrabold wide text-navy">
            Choosing your next heater
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Tankless Water Heaters", href: "/tankless-water-heaters", blurb: "Endless hot water and a smaller footprint." },
                { label: "Tank or tankless: which fits your home?", href: "/blog/tank-or-tankless-water-heater", blurb: "A plain comparison before you decide." },
                { label: "How long does a water heater last?", href: "/blog/how-long-does-a-water-heater-last", blurb: "Reading the label and planning ahead." },
                { label: "Heating", href: "/heating", blurb: "Boilers, radiant heat and water heaters." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Water Heater Repair and Replacement",
            serviceType: "Water heater repair",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Gas water heater repair", "Electric water heater repair", "Water heater replacement", "Water heater flushing"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
