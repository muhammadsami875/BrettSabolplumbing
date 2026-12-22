import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, Check, X } from "lucide-react";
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
import { RichText } from "@/components/ui/RichText";

const PATH = "/toilet-repair";
const DESCRIPTION =
  "Running, leaking, clogged or rocking toilet? Brett Sabol Plumbing repairs and installs toilets in Bucks County, Montgomery County and Northeast Philadelphia.";

export const metadata: Metadata = pageMetadata({
  title: "Toilet Repair and Installation | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const problems = [
  {
    id: "running",
    t: "It keeps running",
    cause: "A worn flapper, a fill valve set too high or a chain that catches.",
    fix: "Replace the flapper or fill valve and set the water level so it stops below the overflow tube.",
  },
  {
    id: "leaking",
    t: "Water on the floor",
    cause: "A failed wax seal under the toilet, a cracked tank, or a loose supply line or tank bolt.",
    fix: "Pull the toilet, check the flange, set it on a new seal and tighten everything to the right torque.",
  },
  {
    id: "clogged",
    t: "It clogs all the time",
    cause: "Too much paper for an older low-flow bowl, something that should not have been flushed, or a partial blockage further down the line.",
    fix: "Clear the bowl and trap. If other drains are slow too, the clog may be in the main line, which is a job for [drain cleaning](/drain-cleaning).",
  },
  {
    id: "rocking",
    t: "It rocks or wobbles",
    cause: "Loose closet bolts, a flange that has broken or sits too low, or a floor that has softened from an old leak.",
    fix: "Repair or replace the flange and reset the toilet solidly. A rocking toilet will break its seal sooner or later.",
  },
  {
    id: "weak",
    t: "Weak or double flushes",
    cause: "Low water level in the tank, clogged rim holes from mineral buildup, or a partially blocked vent.",
    fix: "Adjust the tank, clean the rim jets and check that the drain line is venting properly.",
  },
  {
    id: "noise",
    t: "It fills on its own",
    cause: "Phantom refills, when the tank slowly leaks into the bowl and the fill valve tops it up every so often.",
    fix: "Usually a flapper or seat. Fixing it stops a quiet leak that wastes water around the clock.",
  },
];

const faqs: Faq[] = [
  {
    q: "Should I repair my toilet or replace it?",
    a: "Most toilet problems are inside the tank and cost little to fix. Replacement makes sense when the bowl or tank is cracked, parts for an old model are no longer made, or the toilet clogs constantly because of its design.",
  },
  {
    q: "Do you install toilets I bought myself?",
    a: "Yes. Tell us the model when you call so the right supply line and parts come on the truck. We remove and haul away the old toilet as part of the job.",
  },
  {
    q: "What is a comfort height toilet?",
    a: "A bowl that sits about two inches higher than a standard one, closer to chair height. Many people find it easier to sit and stand, and it is a popular choice when a toilet is being replaced anyway.",
  },
  {
    q: "Why does my toilet smell like sewer gas?",
    a: "A failed wax seal at the floor is the most common cause. It can also be a dried-out trap in a toilet that has not been used in a while. Flush it and see if the smell fades. If not, the seal likely needs replacing.",
  },
  {
    q: "Do you work on commercial restroom fixtures?",
    a: "Yes. Toilets, flush valves, urinals and restroom plumbing for offices, shops and restaurants. See [restaurant plumbing](/restaurant-plumbing) and [commercial plumbing](/commercial).",
  },
];

export default function ToiletRepairPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Residential Plumbing", path: "/residential-plumbing" },
                { name: "Toilet Repair", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Toilet repair and <span className="text-brand">installation</span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              A toilet that runs, leaks, rocks or clogs is rarely a mystery. Find your symptom below, see what usually causes it, and call when you
              want it fixed properly the first time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline" size="lg">
                Book a toilet install
              </ButtonLink>
            </div>
            <nav aria-label="Toilet problems" className="mt-10">
              <p className="text-sm font-semibold text-subtle">Jump to your problem</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {problems.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-line-strong px-3 text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand"
                    >
                      {p.t}
                      <ArrowDown aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <PhotoFrame
            photo={photos.toilet}
            aspect="4 / 4.8"
            priority
            sizes="(min-width: 1024px) 440px, 92vw"
            frameClassName="shadow-[var(--shadow-lift)]"
            className="mx-auto w-full max-w-[26rem] lg:mr-0"
          />
        </div>
      </section>

      <section aria-labelledby="tr-problems" className="section-y">
        <div className="container-site">
          <SectionHeading id="tr-problems" title="Symptom, cause and fix" intro="The six toilet problems that make up nearly every call we get about toilets." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {problems.map((p) => (
              <article key={p.id} id={p.id} className="scroll-mt-28 rounded-md border border-line p-7">
                <h3 className="font-display text-h3 font-extrabold text-navy">{p.t}</h3>
                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-sm font-bold text-subtle">Usual cause</dt>
                    <dd className="mt-0.5 text-muted">{p.cause}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold text-brand">The fix</dt>
                    <dd className="mt-0.5 text-ink">
                      <RichText text={p.fix} />
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="tr-decide" className="section-y border-y border-line bg-surface">
        <div className="container-site">
          <SectionHeading id="tr-decide" title="Repair it or replace it" intro="A toilet can last for decades. The tank parts wear out, the porcelain usually does not." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-md border border-line bg-white p-8">
              <h3 className="font-display text-h3 font-extrabold text-navy">Repair makes sense when</h3>
              <ul className="mt-5 space-y-3">
                {[
                  "The problem is inside the tank: flapper, fill valve, handle",
                  "It leaks at the floor but the bowl is sound",
                  "You like the toilet and parts are still made for it",
                  "It flushes well when it is working",
                ].map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-[1.1rem] shrink-0 text-brand" strokeWidth={2.6} />
                    <span className="text-ink">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-navy bg-navy p-8 text-on-navy">
              <h3 className="font-display text-h3 font-extrabold text-white">Replacement makes sense when</h3>
              <ul className="mt-5 space-y-3">
                {[
                  "The bowl or tank is cracked, even a hairline",
                  "It clogs constantly no matter what goes in",
                  "Parts for that model are no longer available",
                  "You are updating the bathroom or want a taller bowl",
                ].map((x) => (
                  <li key={x} className="flex gap-3">
                    <X aria-hidden className="mt-1 size-[1.1rem] shrink-0 text-sky" strokeWidth={2.6} />
                    <span className="text-white">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tr-install" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="tr-install" title="How a new toilet goes in" />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              The old toilet comes out and the flange underneath gets a close look. A cracked or low flange is the reason many new toilets start
              leaking within a year, so it is repaired or raised before anything else goes on it.
            </p>
            <p>
              The new toilet is set on a fresh seal, bolted down level and connected with a new supply line and shutoff if the old valve is
              stiff or seeping. Then it is flushed several times and checked for leaks at the tank, the supply and the floor. The old toilet leaves
              with the crew.
            </p>
            <p>
              Planning a bigger bathroom update? The same crew handles the rest of the{" "}
              <Link href="/residential-plumbing" className="font-semibold text-brand underline underline-offset-4">
                residential plumbing
              </Link>
              , from faucets and shutoff valves to the drain lines behind the wall.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="tr-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="tr-faq" title="Toilet questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Toilet acting up? Get it sorted."
        text="Call the shop or send a request. If it is overflowing and will not stop, turn the valve behind it clockwise first."
      />

      <section aria-labelledby="tr-related" className="section-y">
        <div className="container-site">
          <h2 id="tr-related" className="text-h2 font-extrabold wide text-navy">
            Also around the bathroom
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Clogged Drain Cleaning", href: "/drain-cleaning", blurb: "Tubs, showers and sinks that will not drain." },
                { label: "Leak Detection", href: "/leak-detection", blurb: "Stains on the ceiling under the bathroom." },
                { label: "Why does my drain keep clogging?", href: "/blog/why-does-my-drain-keep-clogging", blurb: "The usual reasons, and what fixes each one." },
                { label: "Residential Plumbing", href: "/residential-plumbing", blurb: "Repairs and installs for the whole house." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Toilet Repair and Installation",
            serviceType: "Toilet repair",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Running toilet repair", "Toilet leak repair", "Toilet flange repair", "New toilet installation", "Commercial toilet and urinal repair"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
