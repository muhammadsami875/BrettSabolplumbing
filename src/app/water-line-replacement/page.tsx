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
import { CheckList, LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/water-line-replacement";
const DESCRIPTION =
  "Low pressure, a soggy yard or no water? Brett Sabol Plumbing repairs and replaces the buried water service line to your house in Bucks County and Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "Water Service Line Repair and Replacement | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const signs = [
  "Water pressure that has dropped across the whole house, not just one faucet",
  "A wet, sunken or unusually green strip of lawn between the street and the house",
  "A water bill that jumped with no change in how you use water",
  "Rusty or cloudy water when you first open a faucet",
  "Water hissing at the meter or main valve with everything shut off",
  "No water at all, while the neighbors have water",
];

const materials = [
  {
    m: "Lead",
    note: "Found in some homes built before the 1950s, and more often in older Philadelphia homes. Water suppliers have been building inventories of lead lines. Ask yours whether your address is listed.",
  },
  {
    m: "Galvanized steel",
    note: "Rusts from the inside, which narrows the pipe and lowers pressure over the years. Leaks show up at threaded joints first.",
  },
  {
    m: "Copper",
    note: "Long-lasting and still common. It can pinhole in some soil conditions, and older soldered joints can fail.",
  },
  {
    m: "Polyethylene",
    note: "Flexible plastic tubing used for many new service lines. It handles ground movement and does not corrode.",
  },
];

const faqs: Faq[] = [
  {
    q: "Who owns the water line between the street and my house?",
    a: "In most of our area the water company owns the main in the street and usually the line up to the curb stop or meter. The homeowner owns the service line from there into the house. Your water supplier can confirm exactly where their side ends.",
  },
  {
    q: "Can a leaking service line be repaired, or does it need replacing?",
    a: "A single leak in an otherwise sound copper or plastic line can often be repaired at that spot. A galvanized or lead line, or one with several leaks, is usually worth replacing end to end, because the next leak is rarely far behind.",
  },
  {
    q: "How deep is the water line?",
    a: "Service lines in this area are buried below the frost line so they do not freeze, which typically means several feet down. The exact depth varies with the age of the house and the lay of the land.",
  },
  {
    q: "Will you put my yard back after digging?",
    a: "Yes. The trench is backfilled and compacted, and driveway, sidewalk and lawn are restored. Our sewer work uses the same crew and the same approach. See [sewer line repair](/sewer-line-repair).",
  },
  {
    q: "Do I need to tell the water company?",
    a: "Often yes, especially if the curb stop or meter needs to be shut off or the line is being replaced. We will tell you what your supplier expects and help coordinate the shutoff.",
  },
];

export default function WaterLinePage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Sewer Line Repair", path: "/sewer-line-repair" },
                { name: "Water Line Repair", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Water service line repair and <span className="text-brand">replacement</span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              The buried pipe that brings water from the curb into your house works for decades without anyone thinking about it, until the pressure
              drops or the lawn turns soggy. We find the problem, repair or replace the line, and put the yard back.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Request an estimate
              </ButtonLink>
            </div>
          </div>

          {/* Spec card instead of a hero photo */}
          <aside aria-label="About the service line" className="self-center rounded-md border border-line bg-surface p-7">
            <h2 className="font-display text-lg font-extrabold text-navy">Your water service line</h2>
            <dl className="mt-5 divide-y divide-line text-[0.97rem]">
              {[
                ["Runs from", "The curb stop or meter at the street"],
                ["Runs to", "The main shutoff inside your house"],
                ["Buried", "Below the frost line"],
                ["Owned by", "Usually the homeowner, past the curb stop"],
                ["Common materials", "Lead, galvanized, copper, polyethylene"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 py-3">
                  <dt className="font-semibold text-subtle">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section aria-labelledby="wl-signs" className="section-y">
        <div className="container-site grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading id="wl-signs" title="Signs the problem is the service line" intro="One slow faucet is a fixture problem. These point to the line coming into the house." />
            <CheckList className="mt-9" items={signs} />
            <p className="mt-9 max-w-xl text-muted">
              Not sure if you have a leak at all? Try the meter test on our{" "}
              <Link href="/leak-detection" className="font-semibold text-brand underline underline-offset-4">
                leak detection
              </Link>{" "}
              page first.
            </p>
          </div>
          <PhotoFrame photo={photos.yardDig} aspect="3 / 4" caption sizes="(min-width: 1024px) 420px, 92vw" className="w-full max-w-[26rem] lg:justify-self-end" />
        </div>
      </section>

      <section aria-labelledby="wl-materials" className="section-y border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading
            id="wl-materials"
            title="What your line is probably made of"
            intro="The age of the house is the best clue. You can often see the material where the line comes through the basement wall, just before the main shutoff."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m) => (
              <div key={m.m} className="rounded-md border border-line bg-white p-6">
                <h3 className="font-display text-h3 font-extrabold text-navy">{m.m}</h3>
                <p className="mt-3 text-[0.97rem] text-muted">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="wl-job" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="wl-job"
            title="From the first shovel to the last patch"
            intro="Real photos from service line and sewer digs. The trench is shored where it needs to be, the new pipe goes in at depth, and the surface goes back."
          />
          <ul className="mt-12 grid max-w-[47rem] grid-cols-2 gap-4 sm:grid-cols-3">
            {(["thumbBackhoe", "thumbTrench", "thumbSewerWater"] as const).map((k) => (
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
          <ol className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-4">
            {[
              { t: "Locate", d: "Find where the line runs and mark other utilities before digging." },
              { t: "Expose", d: "Dig to the leak, or trench the full run if the line is being replaced." },
              { t: "Replace", d: "New pipe at depth, connected at the curb side and inside the house." },
              { t: "Restore", d: "Backfill, compact and patch the lawn, driveway or sidewalk." },
            ].map((s, i) => (
              <li key={s.t} className="border-t-[3px] border-brand pt-4">
                <span aria-hidden className="tabular text-sm font-black text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-h3 font-bold text-navy">{s.t}</h3>
                <p className="mt-2 text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="wl-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="wl-faq" title="Water line questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Low pressure or a wet yard? Get the line checked."
        text="Call the shop or send a request. If you have no water at all and the neighbors do, call right away."
      />

      <section aria-labelledby="wl-related" className="section-y">
        <div className="container-site">
          <h2 id="wl-related" className="text-h2 font-extrabold wide text-navy">
            Underground work, same crew
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "The other buried line on your property." },
                { label: "Leak Detection", href: "/leak-detection", blurb: "Narrowing down where water is going." },
                { label: "Burst and Frozen Pipe Repair", href: "/burst-pipe-repair", blurb: "Splits inside the house from a cold snap." },
                { label: "Project Gallery", href: "/gallery", blurb: "More photos from digs and restorations." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Water Service Line Repair and Replacement",
            serviceType: "Water line replacement",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Water service line leak repair", "Water line replacement", "Galvanized and lead line replacement", "Yard and driveway restoration"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
