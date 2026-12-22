import type { Metadata } from "next";
import Link from "next/link";
import { Droplets, Gauge, House, Trees } from "lucide-react";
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

const PATH = "/leak-detection";
const DESCRIPTION =
  "Rising water bill, a ceiling stain or water running when nothing is on? Brett Sabol Plumbing finds hidden leaks in walls, slabs and yards across Bucks County.";

export const metadata: Metadata = pageMetadata({
  title: "Leak Detection and Repair in Bucks County | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const signs = [
  { icon: Gauge, t: "The bill keeps climbing", d: "Water use goes up from one bill to the next while your habits stay the same." },
  { icon: Droplets, t: "Stains and soft spots", d: "Brown rings on a ceiling, bubbling paint, a floor that feels spongy near a bathroom." },
  { icon: House, t: "Running water sounds", d: "A hiss or trickle in a wall when every faucet and toilet is off." },
  { icon: Trees, t: "A green or wet strip in the yard", d: "One patch of lawn that stays soggy or grows faster along the line to the street." },
];

const places = [
  {
    where: "Under bathrooms",
    what: "Wax rings that have failed under toilets, tub and shower drains, and supply lines to the vanity. These leaks show up on the ceiling of the room below.",
  },
  {
    where: "Inside kitchen walls",
    what: "Supply lines on an outside wall, the dishwasher connection and the drain behind the sink cabinet. Look for a warped cabinet floor first.",
  },
  {
    where: "Around the water heater and boiler",
    what: "Relief valves that drip, fittings on the supply side and slow seeps at the base of the tank. Small puddles here are an early warning, not a nuisance.",
  },
  {
    where: "Under a slab",
    what: "Homes built on a concrete slab, common in parts of Lower Bucks, can have supply or heating pipes in or under the floor. Warm spots on the floor are a clue.",
  },
  {
    where: "In the yard",
    what: "The buried service line between the curb stop and the house. Old galvanized and copper lines can pinhole or split, and the water soaks away before it shows.",
  },
];

const faqs: Faq[] = [
  {
    q: "How do I check my house for a leak with the water meter?",
    a: "Turn off every faucet, appliance and toilet. Write down the meter reading, or watch the small leak indicator dial if your meter has one. Wait an hour without using water. If the reading moved or the dial is spinning, water is going somewhere.",
  },
  {
    q: "Is a running toilet a leak?",
    a: "Yes, and it can waste a lot of water. Add a few drops of food coloring to the tank and wait fifteen minutes without flushing. Color in the bowl means the flapper is leaking. See [toilet repair](/toilet-repair).",
  },
  {
    q: "Will you have to open my walls?",
    a: "Only where the leak is. The work starts with narrowing it down: which fixture, which line, which side of the wall. The goal is the smallest opening that lets us repair it properly.",
  },
  {
    q: "Who is responsible for a leak between the street and my house?",
    a: "In most of our area the homeowner owns the service line from the curb stop or meter to the house, and the water company owns the main in the street. Your water supplier can confirm where their side ends. See [water line repair](/water-line-replacement).",
  },
  {
    q: "Can a small leak really cause much damage?",
    a: "Yes. A slow drip inside a wall can rot framing, ruin drywall and grow mold for months before anyone sees it. Finding it early costs far less than the repairs that follow.",
  },
];

export default function LeakDetectionPage() {
  return (
    <>
      {/* Text hero with the warning signs as a band below */}
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { name: "Residential Plumbing", path: "/residential-plumbing" },
              { name: "Leak Detection", path: PATH },
            ]}
          />
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <h1 className="text-display font-black wide text-navy">
              Leak detection for the water you <span className="text-brand">cannot see</span>
            </h1>
            <div>
              <p className="text-lead text-muted">
                Most leaks are hidden in a wall, under a floor or in the yard long before they show. We track them down, open only what we need to
                and repair the pipe properly.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <CallButton />
                <ButtonLink href="/contact#quote" variant="outline" size="lg">
                  Request a visit
                </ButtonLink>
              </div>
            </div>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {signs.map(({ icon: Icon, t, d }) => (
              <li key={t} className="bg-white p-6">
                <Icon aria-hidden className="size-6 text-brand" strokeWidth={1.9} />
                <h2 className="mt-4 font-display text-lg font-bold text-navy">{t}</h2>
                <p className="mt-1.5 text-[0.97rem] text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where leaks hide */}
      <section aria-labelledby="ld-where" className="section-y">
        <div className="container-site grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading
              id="ld-where"
              title="Where leaks hide in a typical house"
              intro="Knowing the usual spots is half the work. These are the places we check first, roughly in the order we find them."
            />
            <ol className="mt-10 border-t border-line">
              {places.map((p, i) => (
                <li key={p.where} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6">
                  <span aria-hidden className="tabular pt-0.5 font-display text-lg font-black text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-h3 font-bold text-navy">{p.where}</h3>
                    <p className="mt-2 text-muted">{p.what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:pt-24">
            <PhotoFrame photo={photos.yardDig} aspect="3 / 4" caption sizes="(min-width: 1024px) 400px, 92vw" className="w-full max-w-[26rem]" />
            <p className="mt-5 max-w-[26rem] text-muted">
              When the leak is on the buried line, the crew digs to it, repairs or replaces the pipe and puts the lawn back.
            </p>
          </div>
        </div>
      </section>

      {/* Meter test */}
      <section aria-labelledby="ld-meter" className="section-y border-y border-line bg-brand-50">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            id="ld-meter"
            title="A ten-minute test you can do before calling"
            intro="Your water meter is the simplest leak detector in the house. This tells you whether there is a leak, though not where it is."
          />
          <ol className="space-y-5">
            {[
              "Turn off every faucet, the washer, the dishwasher and the ice maker. Make sure no toilet is refilling.",
              "Find the meter, usually in the basement near where the water line comes in. Note the reading or the small triangle or star dial.",
              "Wait at least an hour without using any water. Overnight is even better.",
              "Check again. If the numbers moved or the small dial is turning, water is leaving the pipes somewhere.",
            ].map((step, i) => (
              <li key={step} className="flex gap-5 rounded-md border border-brand-100 bg-white p-5">
                <span aria-hidden className="tabular grid size-9 shrink-0 place-items-center rounded-sm bg-brand font-display font-black text-white">
                  {i + 1}
                </span>
                <p className="pt-1 text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* After it is found */}
      <section aria-labelledby="ld-repair" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="ld-repair"
            title="Finding it is only useful if the repair is right"
            intro="Because a Master Plumber does both, the leak you called about gets fixed in the same visit when it can be."
          />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              A leaking supply line gets new pipe and fittings, cut back to sound material. A drain that is seeping gets resealed or replaced. A
              toilet that is leaking at the floor gets a new seal and a check of the flange underneath.
            </p>
            <p>
              If the leak turns out to be a sign of a bigger problem, like old galvanized pipe that is rusting through in several places, you will
              hear that plainly, along with what it would take to fix it for good. Sometimes the answer is a single repair and a watchful eye. Sometimes it is
              replacing a run of pipe before the next leak.
            </p>
            <p>
              Leaks that started with a freeze are covered on our{" "}
              <Link href="/burst-pipe-repair" className="font-semibold text-brand underline underline-offset-4">
                burst pipe repair
              </Link>{" "}
              page. Leaks at the water heater are on{" "}
              <Link href="/water-heater-repair" className="font-semibold text-brand underline underline-offset-4">
                water heater repair
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ld-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="ld-faq" title="Leak detection questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Think you have a hidden leak? Get it found."
        text="Call the shop or send a request with what you are seeing. If water is actively coming through a ceiling, shut off the main and call right away."
      />

      <section aria-labelledby="ld-related" className="section-y">
        <div className="container-site">
          <h2 id="ld-related" className="text-h2 font-extrabold wide text-navy">
            Related repairs
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Water Line Repair and Replacement", href: "/water-line-replacement", blurb: "When the leak is in the buried service line." },
                { label: "Toilet Repair", href: "/toilet-repair", blurb: "Running toilets and leaks at the floor." },
                { label: "Burst and Frozen Pipe Repair", href: "/burst-pipe-repair", blurb: "Splits from a cold snap." },
                { label: "Residential Plumbing", href: "/residential-plumbing", blurb: "Everything else around the house." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Leak Detection and Repair",
            serviceType: "Leak detection",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Hidden water leak detection", "Slab leak location", "Service line leak repair", "Wall and ceiling leak repair"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
