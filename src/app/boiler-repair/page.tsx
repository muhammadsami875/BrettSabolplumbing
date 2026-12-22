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

const PATH = "/boiler-repair";
const DESCRIPTION =
  "Hot-water boiler losing pressure, banging or not heating? Brett Sabol Plumbing repairs boilers, circulators and zone valves in Bucks County and Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "Boiler Repair in Bucks County and Philadelphia | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const parts = [
  { t: "Circulator pump", d: "Moves hot water through the loop. When it fails, the boiler gets hot but the house stays cold." },
  { t: "Expansion tank", d: "Absorbs the extra volume as water heats. A failed tank makes pressure spike and the relief valve drip." },
  { t: "Pressure relief valve", d: "Opens if pressure gets too high. A valve that drips constantly is telling you something upstream is wrong." },
  { t: "Fill valve", d: "Keeps the system topped up. A stuck one lets pressure fall too low or creep too high." },
  { t: "Zone valves", d: "Open and close each heating zone. One cold zone while the others work usually points here." },
  { t: "Air in the system", d: "Gurgling, cold radiator tops and noisy pipes. Bleeding and a working air separator fix it." },
];

const faqs: Faq[] = [
  {
    q: "What should my boiler pressure be?",
    a: "Most residential hot-water boilers sit around 12 to 15 psi when cold and rise as they heat, staying well under 30 psi, where the relief valve opens. Check the label on your boiler for its exact range. Our guide on [why a boiler loses pressure](/blog/why-is-my-boiler-losing-pressure) covers the common causes.",
  },
  {
    q: "Why is my boiler making banging or kettling noises?",
    a: "Banging is often air in the pipes or water hammer from zone valves. A rumbling, kettle-like sound usually means scale or sludge in the heat exchanger making water flash to steam. Both should be looked at before they cause damage.",
  },
  {
    q: "One room is cold but the rest of the house is warm. Why?",
    a: "Usually trapped air in that radiator or baseboard, a zone valve that is not opening, or a thermostat problem in that zone. Try bleeding the radiator first. If that does not help, call.",
  },
  {
    q: "Do you repair steam boilers or forced-air furnaces?",
    a: "Our heating work is hot-water heat: boilers, the piping and radiant systems they feed, and water heaters. For forced-air furnaces, ductwork or air conditioning, you will want an HVAC contractor. If you are unsure which you have, call and describe it.",
  },
  {
    q: "Should I repair or replace an old boiler?",
    a: "A well-maintained cast iron boiler can run for decades, and most failures are in parts around it that are very repairable. Replacement makes sense when the heat exchanger itself is leaking or cracked, or repairs are becoming a yearly event. You will get a straight answer either way.",
  },
];

/** Simple pressure gauge drawing. Values are typical, not a reading. */
function GaugeIllustration() {
  const arc = (from: number, to: number, r = 88) => {
    const toXY = (v: number) => {
      const a = Math.PI * (1 - v / 40);
      return [100 + r * Math.cos(a), 100 - r * Math.sin(a)];
    };
    const [x1, y1] = toXY(from);
    const [x2, y2] = toXY(to);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  const needle = (() => {
    const a = Math.PI * (1 - 14 / 40);
    return [100 + 70 * Math.cos(a), 100 - 70 * Math.sin(a)];
  })();
  return (
    <svg viewBox="0 0 200 120" role="img" aria-labelledby="gauge-title" className="w-full max-w-md">
      <title id="gauge-title">Typical boiler pressure: about 12 to 15 psi cold, under 30 psi hot, relief valve opens at 30</title>
      <path d={arc(0, 12)} stroke="var(--color-line-strong)" strokeWidth="14" fill="none" />
      <path d={arc(12, 25)} stroke="var(--color-brand)" strokeWidth="14" fill="none" />
      <path d={arc(25, 30)} stroke="var(--color-navy-700)" strokeWidth="14" fill="none" />
      <path d={arc(30, 40)} stroke="var(--color-red)" strokeWidth="14" fill="none" />
      <line x1="100" y1="100" x2={needle[0]} y2={needle[1]} stroke="var(--color-navy)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="7" fill="var(--color-navy)" />
      <text x="12" y="116" fontSize="10" fill="var(--color-muted)">0</text>
      <text x="178" y="116" fontSize="10" fill="var(--color-muted)">40 psi</text>
    </svg>
  );
}

export default function BoilerRepairPage() {
  return (
    <>
      <section className="border-b border-brand-100 bg-brand-50">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Heating", path: "/heating" },
                { name: "Boiler Repair", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Hot-water <span className="text-red">boiler repair</span> when the house goes cold
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Boilers rarely fail all at once. A pump wears out, an expansion tank waterlogs, a valve sticks. We find the part that is actually
              wrong, repair it, and leave the system running quietly at the right pressure.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/emergency-plumber" variant="outline" size="lg">
                No heat tonight?
              </ButtonLink>
            </div>
          </div>
          <PhotoFrame
            photo={photos.radiant}
            aspect="3 / 4"
            position="40% 70%"
            priority
            sizes="(min-width: 1024px) 400px, 92vw"
            frameClassName="shadow-[var(--shadow-lift)]"
            className="mx-auto w-full max-w-[23rem] lg:mr-0"
          />
        </div>
      </section>

      {/* Gauge */}
      <section aria-labelledby="br-gauge" className="section-y">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="br-gauge"
              title="Learn to read the gauge on your boiler"
              intro="Every hot-water boiler has a pressure and temperature gauge. Knowing what normal looks like is the easiest way to catch trouble early."
            />
            <dl className="mt-9 space-y-4">
              {[
                { c: "bg-line-strong", t: "Below about 12 psi cold", d: "Too low. Upper floors may not get heat. Often a fill valve problem or a small leak." },
                { c: "bg-brand", t: "About 12 to 25 psi", d: "The normal working range for most homes, low when cold and higher when hot." },
                { c: "bg-navy-700", t: "Approaching 30 psi", d: "Too high. Often a waterlogged expansion tank or a fill valve letting by." },
                { c: "bg-red", t: "30 psi and up", d: "The relief valve opens and dumps water. Call before it becomes a habit." },
              ].map((x) => (
                <div key={x.t} className="grid grid-cols-[1rem_1fr] gap-4">
                  <span aria-hidden className={`mt-1.5 size-4 rounded-sm ${x.c}`} />
                  <div>
                    <dt className="font-display font-bold text-navy">{x.t}</dt>
                    <dd className="text-muted">{x.d}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-subtle">Typical figures. Your boiler&apos;s label gives its exact range.</p>
          </div>
          <div className="rounded-md border border-line bg-surface p-8 sm:p-10">
            <GaugeIllustration />
          </div>
        </div>
      </section>

      {/* Before you call */}
      <section aria-labelledby="br-check" className="section-y border-y border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="br-check" title="No heat? Check these first" intro="Five minutes that sometimes solve it, and always make the service call faster." />
          <ol className="divide-y divide-line border-y border-line">
            {[
              "Is the thermostat calling for heat, set a few degrees above room temperature, with fresh batteries?",
              "Is the boiler's power switch on? It often looks like a light switch at the top of the basement stairs.",
              "What does the pressure gauge read? Write it down.",
              "Is there any water on the floor around the boiler or under the relief valve pipe?",
              "Is it one cold room, one zone, or the whole house? That tells us a lot.",
            ].map((q, i) => (
              <li key={q} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                <span aria-hidden className="tabular font-display font-black text-brand">
                  {i + 1}.
                </span>
                <span className="text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Parts */}
      <section aria-labelledby="br-parts" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="br-parts"
            title="The parts that usually need the repair"
            intro="The boiler itself is often fine. The pumps, valves and tanks around it do the wearing out."
          />
          <dl className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {parts.map((p) => (
              <div key={p.t} className="bg-white p-6">
                <dt className="font-display text-h3 font-bold text-navy">{p.t}</dt>
                <dd className="mt-2 text-muted">{p.d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl text-muted">
            Radiant floors, baseboard loops and the manifolds that feed them are covered on{" "}
            <Link href="/radiant-heating" className="font-semibold text-brand underline underline-offset-4">
              radiant heating
            </Link>
            . If the boiler also makes your hot water through an indirect tank, that tank is part of the same visit.
          </p>
        </div>
      </section>

      <section aria-labelledby="br-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="br-faq" title="Boiler questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Boiler acting up? Call before the cold snap."
        text="24-hour emergency service is available for no heat. For noises, pressure swings and drips, send a request and we will set up a visit."
      />

      <section aria-labelledby="br-related" className="section-y">
        <div className="container-site">
          <h2 id="br-related" className="text-h2 font-extrabold wide text-navy">
            Related heating work
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Radiant Heating", href: "/radiant-heating", blurb: "Floors, manifolds and hydronic loops." },
                { label: "Why is my boiler losing pressure?", href: "/blog/why-is-my-boiler-losing-pressure", blurb: "The usual causes and what each one means." },
                { label: "Heating", href: "/heating", blurb: "Boilers, radiant heat and water heaters." },
                { label: "Burst and Frozen Pipe Repair", href: "/burst-pipe-repair", blurb: "What can happen when the heat goes out." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Hot-Water Boiler Repair",
            serviceType: "Boiler repair",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Boiler pressure problems", "Circulator pump replacement", "Expansion tank replacement", "Zone valve repair", "Relief valve replacement"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
