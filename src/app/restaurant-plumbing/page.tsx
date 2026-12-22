import type { Metadata } from "next";
import Link from "next/link";
import { ChefHat, Clock3, Droplet, ShieldCheck, Toilet } from "lucide-react";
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

const PATH = "/restaurant-plumbing";
const DESCRIPTION =
  "Restaurant plumber for Bucks County and Philadelphia: grease line jetting, restroom repairs, high-capacity hot water and backflow testing, planned around service.";

export const metadata: Metadata = pageMetadata({
  title: "Restaurant Plumber in Bucks County and Philly | Brett Sabol",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const areas = [
  { id: "kitchen", icon: ChefHat, t: "Kitchen drains", d: "Grease lines, floor drains, prep sinks" },
  { id: "restrooms", icon: Toilet, t: "Restrooms", d: "Toilets, urinals, flush valves, sinks" },
  { id: "hot-water", icon: Droplet, t: "Hot water", d: "High-capacity and tankless systems" },
  { id: "backflow", icon: ShieldCheck, t: "Backflow", d: "Yearly testing and repairs" },
];

const faqs: Faq[] = [
  {
    q: "Can you work before we open or after we close?",
    a: "Planned work is scheduled around your service as much as possible, and 24-hour emergency service is available when a line backs up in the middle of a dinner rush. Tell us your hours when you call.",
  },
  {
    q: "Do you pump grease traps?",
    a: "Pumping the trap or interceptor is usually handled by a grease hauler on a set schedule. We handle the plumbing around it: jetting the grease lines, clearing floor drains and repairing the trap connections and piping.",
  },
  {
    q: "How often should a restaurant's grease line be jetted?",
    a: "It depends on the menu, the volume and how well the trap is maintained. Busy kitchens that fry a lot often benefit from jetting on a regular schedule rather than waiting for a backup. After the first cleaning we can suggest a sensible interval.",
  },
  {
    q: "Does my restaurant need backflow testing?",
    a: "Most commercial kitchens have at least one backflow preventer, and water suppliers generally require them to be tested every year. Brett is backflow certified. See [backflow testing](/backflow-testing).",
  },
  {
    q: "Do you work for property managers with several tenants?",
    a: "Yes. Strip centers and mixed-use buildings often have restaurants beside offices and shops. We work with owners and managers on the whole building. See [commercial plumbing](/commercial).",
  },
];

export default function RestaurantPlumbingPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:pt-20 lg:pb-0">
          <Breadcrumbs
            items={[
              { name: "Commercial Plumbing", path: "/commercial" },
              { name: "Restaurant Plumbing", path: PATH },
            ]}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div>
              <h1 className="text-display font-black wide text-navy">
                Restaurant plumbing that works around <span className="text-brand">service</span>
              </h1>
              <p className="text-lead mt-6 max-w-2xl text-muted">
                A backed-up grease line or a closed restroom costs a restaurant money every hour. Master Plumber Brett Sabol&apos;s crew keeps
                kitchens, restrooms and hot water running for restaurants across Bucks County, Montgomery County and Philadelphia.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CallButton />
                <ButtonLink href="/contact#quote" variant="outline" size="lg">
                  Set up a service visit
                </ButtonLink>
              </div>
            </div>
            <div className="flex items-start gap-4 self-start rounded-md border border-line bg-surface p-6">
              <Clock3 aria-hidden className="mt-0.5 size-6 shrink-0 text-red" strokeWidth={2} />
              <p className="text-muted">
                <strong className="block font-display text-lg text-navy">Backup during a rush?</strong>
                24-hour emergency service is available. Call 215.666.3086.
              </p>
            </div>
          </div>
          <nav aria-label="Restaurant plumbing areas" className="mt-12 lg:mt-16">
            <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {areas.map(({ id, icon: Icon, t, d }) => (
                <li key={id} className="border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
                  <a href={`#${id}`} className="group flex h-full gap-4 p-6 transition-colors hover:bg-brand-50">
                    <Icon aria-hidden className="size-6 shrink-0 text-brand" strokeWidth={1.9} />
                    <span>
                      <span className="block font-display text-lg font-extrabold text-navy group-hover:text-brand">{t}</span>
                      <span className="block text-sm text-muted">{d}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Kitchen */}
      <section id="kitchen" aria-labelledby="rp-kitchen" className="section-y scroll-mt-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="rp-kitchen"
            title="Kitchen drains and grease lines"
            intro="Grease cools and hardens on the inside of the pipe between the kitchen and the trap. Snaking pokes a hole through it. Jetting scours the pipe clean."
          />
          <div>
            <CheckList
              items={[
                "High-pressure jetting of grease lines to the trap",
                "Floor drains and floor sinks that back up or smell",
                "Three-compartment and prep sink drains",
                "Grease trap connections and piping repairs",
                "Dishwasher drain and supply connections",
              ]}
            />
            <p className="mt-8 text-muted">
              More on how jetting works on our{" "}
              <Link href="/jet-drain-cleaning" className="font-semibold text-brand underline underline-offset-4">
                jet drain cleaning
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* Restrooms */}
      <section id="restrooms" aria-labelledby="rp-restrooms" className="section-y scroll-mt-28 border-y border-line bg-surface">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <PhotoFrame photo={photos.restroom} aspect="1 / 1" caption sizes="(min-width: 1024px) 420px, 92vw" className="w-full max-w-[26rem]" />
          <div>
            <SectionHeading
              id="rp-restrooms"
              title="Restrooms customers never have to think about"
              intro="An out-of-order sign on the restroom door is the plumbing problem every guest notices."
            />
            <dl className="mt-9 grid gap-x-10 sm:grid-cols-2">
              {[
                { t: "Toilets and flush valves", d: "Running valves, weak flushes, clogs and leaks at the base." },
                { t: "Urinals", d: "Slow drains, odors and failed flush valves." },
                { t: "Sinks and faucets", d: "Drips, low flow and drains that hold water." },
                { t: "Hidden leaks", d: "Ceiling stains under an upstairs restroom are worth a call early." },
              ].map((x) => (
                <div key={x.t} className="border-t border-line py-5">
                  <dt className="font-display text-lg font-bold text-navy">{x.t}</dt>
                  <dd className="mt-1 text-muted">{x.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Hot water */}
      <section id="hot-water" aria-labelledby="rp-hot" className="on-navy section-y scroll-mt-28 bg-navy">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading
              id="rp-hot"
              tone="navy"
              title="Hot water that keeps up with the dish machine"
              intro="Restaurants use hot water in bursts: the dish machine, handwashing, prep and cleanup all at once. A system sized for an office will not keep up."
            />
            <p className="mt-6 max-w-2xl text-on-navy">
              High-capacity systems often combine storage tanks with tankless units, so sudden peaks are covered and steady demand never runs out.
              We service and install these setups, and repair the standard tank heaters many smaller restaurants rely on.
            </p>
          </div>
          <div className="self-center space-y-4">
            <Link href="/tankless-water-heaters" className="block rounded-md border border-white/20 p-6 transition-colors hover:border-sky hover:bg-navy-800">
              <span className="block font-display text-lg font-extrabold text-white">Tankless and high-capacity systems</span>
              <span className="mt-1 block text-sm text-on-navy">How storage and tankless work together.</span>
            </Link>
            <Link href="/water-heater-repair" className="block rounded-md border border-white/20 p-6 transition-colors hover:border-sky hover:bg-navy-800">
              <span className="block font-display text-lg font-extrabold text-white">Water heater repair</span>
              <span className="mt-1 block text-sm text-on-navy">When the tank heater stops keeping up.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Backflow */}
      <section id="backflow" aria-labelledby="rp-backflow" className="section-y scroll-mt-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="rp-backflow" title="Backflow testing, done and documented" />
          <div className="measure space-y-4 text-[1.06rem] text-muted">
            <p>
              Soda systems, dish machines, chemical dispensers and fire lines all connect to the drinking water supply, which is why commercial
              kitchens carry backflow preventers. Water suppliers typically require those devices to be tested every year.
            </p>
            <p>
              Brett Sabol is backflow certified. The test is done, the results are written up for your water supplier, and if a device fails, the
              repair is handled by the same crew rather than a second contractor. See{" "}
              <Link href="/backflow-testing" className="font-semibold text-brand underline underline-offset-4">
                backflow testing
              </Link>{" "}
              for how a test works.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="rp-faq" className="section-y border-t border-line bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="rp-faq" title="Restaurant plumbing questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Keep the kitchen running. Call the shop."
        text="Tell us your hours and what is going on. Planned work is fit around service, and emergency calls are answered day and night."
      />

      <section aria-labelledby="rp-related" className="section-y">
        <div className="container-site">
          <h2 id="rp-related" className="text-h2 font-extrabold wide text-navy">
            For businesses
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Commercial Plumbing", href: "/commercial", blurb: "Offices, retail and multi-unit buildings." },
                { label: "Backflow Testing", href: "/backflow-testing", blurb: "Certified yearly tests and repairs." },
                { label: "Backflow testing requirements in Pennsylvania", href: "/blog/backflow-testing-requirements", blurb: "Who needs a test and why." },
                { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Grease lines and repeat clogs." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Restaurant Plumbing",
            serviceType: "Commercial kitchen plumbing",
            description: DESCRIPTION,
            path: PATH,
            offers: ["Grease line jetting", "Floor drain clearing", "Commercial restroom repair", "High-capacity water heaters", "Backflow testing"],
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
