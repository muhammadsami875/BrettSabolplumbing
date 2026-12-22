import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";

const PATH = "/sewer-backup";
const DESCRIPTION =
  "Sewage coming up the basement floor drain? Brett Sabol Plumbing clears main sewer lines and finds the cause across Bucks County and Northeast Philly, 24 hours.";

export const metadata: Metadata = pageMetadata({
  title: "Sewer Backup in Basement? Main Line Clearing | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const causes = [
  {
    t: "Tree roots",
    d: "Roots find the joints in older clay and cast iron laterals, grow inside and catch everything that comes down the line. The most common cause in established neighborhoods.",
  },
  {
    t: "Grease and wipes",
    d: "Cooking grease hardens in the pipe and wipes snag on it. Together they build a plug that gets a little bigger every week.",
  },
  {
    t: "A sag, break or collapse",
    d: "Settling soil can leave a low spot where waste sits, or crack the pipe. A broken section needs [sewer line repair](/sewer-line-repair), not just clearing.",
  },
  {
    t: "A problem in the street",
    d: "Less often, the city or township main is blocked and backs up into several houses. If neighbors have the same problem, call your sewer authority too.",
  },
];

const faqs: Faq[] = [
  {
    q: "Why is sewage coming up through my basement floor drain?",
    a: "The floor drain is usually the lowest opening on the sewer line. When the main line is blocked between the house and the street, wastewater from upstairs has nowhere to go and comes out at the lowest point first.",
  },
  {
    q: "Can I keep using the toilets upstairs?",
    a: "No. Every flush, shower or load of laundry adds to the backup. Stop all water use until the line is cleared.",
  },
  {
    q: "Is the backup my responsibility or the township's?",
    a: "In most of our area the homeowner owns the lateral from the house to the connection at the main, and the municipality owns the main itself. Rules vary by town and by Philadelphia, so check with your sewer authority. Our guide on [who is responsible for the sewer lateral](/blog/who-is-responsible-for-the-sewer-lateral) explains it in more detail.",
  },
  {
    q: "Will it happen again?",
    a: "If roots or grease caused it, it can return without a fix for the cause. Jetting the line clean, regular maintenance or repairing a damaged section all reduce the odds. We will tell you which applies.",
  },
  {
    q: "Is it safe to clean up sewage myself?",
    a: "Sewage carries bacteria and viruses. Keep children and pets away, wear gloves and boots, and do not use a household vacuum. For more than a small amount, or anything that soaked into carpet or drywall, a water damage restoration company is the safer choice.",
  },
];

export default function SewerBackupPage() {
  return (
    <>
      {/* Warning-band hero */}
      <section className="border-b border-red/20 bg-red-50">
        <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Sewer Line Repair", path: "/sewer-line-repair" },
                { name: "Sewer Backup", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-navy">
              Sewer backing up into the <span className="text-red">basement?</span>
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-muted">
              Wastewater coming up a floor drain, tub or toilet almost always means the main line is blocked. Call 215.666.3086 at any hour. The
              crew clears the line from a cleanout and finds out what caused it.
            </p>
            <div className="mt-8">
              <CallButton label="Call now" />
            </div>
          </div>
          <div className="self-center rounded-md border-2 border-red bg-white p-7 sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-h3 font-extrabold text-red">
              <AlertTriangle aria-hidden className="size-6" strokeWidth={2.2} />
              Do this right now
            </h2>
            <ul className="mt-5 space-y-3.5 text-ink">
              <li>
                <strong className="font-bold">Stop using water.</strong> No flushing, showers, laundry or dishwasher.
              </li>
              <li>
                <strong className="font-bold">Keep people and pets out</strong> of the wet area.
              </li>
              <li>
                <strong className="font-bold">Do not use chemicals</strong> or plunge the floor drain.
              </li>
              <li>
                <strong className="font-bold">Take photos</strong> before cleanup for insurance.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Causes */}
      <section aria-labelledby="sb-causes" className="section-y">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="sb-causes"
            title="Why a main line backs up"
            intro="Clearing the line stops the flood. Knowing the cause is what keeps it from happening again next month."
          />
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {causes.map((c, i) => (
              <li key={c.t} className="border-t-[3px] border-navy py-6">
                <span aria-hidden className="tabular font-display text-sm font-black text-subtle">
                  Cause {i + 1}
                </span>
                <h3 className="mt-1 font-display text-h3 font-extrabold text-navy">{c.t}</h3>
                <p className="mt-2 text-muted">
                  <RichText text={c.d} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cleanouts, with photo */}
      <section aria-labelledby="sb-cleanout" className="section-y border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <PhotoFrame photo={photos.crewCleanouts} aspect="3 / 4" caption sizes="(min-width: 1024px) 420px, 92vw" className="w-full max-w-[26rem]" />
          <div>
            <SectionHeading
              id="sb-cleanout"
              title="The cleanout: the right way into the line"
              intro="A cleanout is a capped pipe that gives straight access to the sewer line, usually in the basement near the front wall or outside near the house."
            />
            <div className="measure mt-7 space-y-4 text-[1.06rem] text-muted">
              <p>
                Clearing a main line through a toilet or a floor drain risks more mess and can miss the blockage. Through a cleanout, the cable or
                jetter goes straight down the line toward the street.
              </p>
              <p>
                Some older homes have no outside cleanout, or one that is buried. Adding cleanout risers, like the ones in this photo, makes every
                future service call faster and cleaner. It is often done during a{" "}
                <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                  sewer line repair
                </Link>
                .
              </p>
              <p>
                For lines that back up again and again from roots or grease,{" "}
                <Link href="/jet-drain-cleaning" className="font-semibold text-brand underline underline-offset-4">
                  hydro jetting
                </Link>{" "}
                cleans the pipe wall instead of punching a small hole through the blockage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Review */}
      <section aria-labelledby="sb-review" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="sb-review"
            title="A second opinion that saved a dig"
            intro="A customer was told their sewer pipe was broken and needed an excavator. Here is what happened next, in their words."
          />
          <QuoteBlock id="second-opinion-sewer" size="lg" />
        </div>
      </section>

      {/* Cleanup note */}
      <section aria-labelledby="sb-cleanup" className="section-y pt-0">
        <div className="container-site">
          <div className="flex flex-col gap-5 rounded-md border border-line bg-brand-50 p-7 sm:flex-row sm:p-9">
            <AlertTriangle aria-hidden className="size-7 shrink-0 text-brand" strokeWidth={1.8} />
            <div>
              <h2 id="sb-cleanup" className="font-display text-h3 font-extrabold text-navy">
                About the cleanup
              </h2>
              <p className="mt-2 max-w-3xl text-muted">
                We clear and repair the plumbing. Drying out a basement and cleaning soaked carpet, drywall or belongings is work for a water damage
                restoration company, and your insurer may have one they work with. Clearing the line first keeps the problem from getting worse while
                you sort that out.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sb-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="sb-faq" title="Sewer backup questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Sewage coming up? Stop the water and call."
        text="24-hour emergency service across Bucks County, Montgomery County and Philadelphia. The crew will clear the line and tell you what caused it."
      />

      <section aria-labelledby="sb-related" className="section-y">
        <div className="container-site">
          <h2 id="sb-related" className="text-h2 font-extrabold wide text-navy">
            Fixing the cause
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Scouring roots and grease off the pipe wall." },
                { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "Digging and replacing a broken lateral." },
                { label: "Who is responsible for the sewer lateral?", href: "/blog/who-is-responsible-for-the-sewer-lateral", blurb: "Your pipe, the township's pipe, and where one ends." },
                { label: "24-Hour Emergency Plumber", href: "/emergency-plumber", blurb: "Other after-hours emergencies." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Sewer Backup Clearing",
            serviceType: "Main sewer line clearing",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Main sewer line clearing", "Basement floor drain backups", "Root clearing", "Cleanout installation"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
