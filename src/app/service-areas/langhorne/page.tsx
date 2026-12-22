import type { Metadata } from "next";
import Link from "next/link";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { CheckList, LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { GuidesFor } from "@/components/blog/GuidesFor";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PATH = "/service-areas/langhorne";
const DESCRIPTION =
  "Plumber in Langhorne, PA for older borough homes and Middletown neighborhoods. Pipe repairs, sewer lines, water heaters and boilers from Brett Sabol Plumbing.";

export const metadata: Metadata = pageMetadata({
  title: "Plumber in Langhorne, PA | Brett Sabol Plumbing",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const faqs: Faq[] = [
  {
    q: "Do you work in Langhorne Borough and Langhorne Manor?",
    a: "Yes, along with Penndel, Hulmeville and the Langhorne addresses in Middletown Township. If your mail says Langhorne, we cover it.",
  },
  {
    q: "My house is very old. Can you work with the original plumbing?",
    a: "Yes. Older homes often have a mix of cast iron drains, galvanized supply pipe and later copper repairs. We repair what is sound, replace what is failing, and connect old to new properly. You will hear honestly which parts are near the end of their life.",
  },
  {
    q: "Why is my water pressure so low in an older house?",
    a: "The usual culprit is galvanized steel supply pipe that has rusted on the inside and narrowed. It can also be a failing main valve or a problem in the service line from the street. See [water line repair](/water-line-replacement).",
  },
  {
    q: "Do you serve businesses near Oxford Valley?",
    a: "Yes. Shops, offices and restaurants in the Oxford Valley and Route 1 area call us for restroom repairs, grease lines, water heaters and backflow testing. See [commercial plumbing](/commercial).",
  },
];

export default function LanghornePage() {
  return (
    <>
      {/* Navy panel beside the photo */}
      <section className="border-b border-line bg-white">
        <div className="container-site grid gap-6 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:py-16">
          <div className="on-navy rounded-md bg-navy p-8 sm:p-10 lg:p-12">
            <Breadcrumbs
              tone="navy"
              items={[
                { name: "Service Areas", path: "/service-areas" },
                { name: "Bucks County", path: "/service-areas/bucks-county" },
                { name: "Langhorne", path: PATH },
              ]}
            />
            <h1 className="text-display mt-6 font-black wide text-white">
              Plumber in <span className="text-sky">Langhorne</span>, from historic borough homes to Middletown streets
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-on-navy">
              Langhorne has some of the oldest houses in Lower Bucks and plenty of newer neighborhoods around them. Old pipe and new pipe both need
              someone who knows how to work with them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <ButtonLink href="/contact#quote" variant="outline-light" size="lg">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <PhotoFrame
            photo={photos.drivewayRestore}
            aspect="3 / 4"
            priority
            sizes="(min-width: 1024px) 400px, 92vw"
            className="mx-auto w-full max-w-[26rem] lg:max-w-none"
          />
        </div>
      </section>

      {/* Borough and township */}
      <section aria-labelledby="lh-two" className="section-y">
        <div className="container-site">
          <SectionHeading
            id="lh-two"
            title="Two kinds of Langhorne"
            intro="The plumbing in a house built before 1900 and a house built in 1975 have very little in common. We see both every month."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="font-display text-h3 font-extrabold text-navy">The borough and its older homes</h3>
              <p className="mt-3 text-muted">
                Langhorne Borough, Langhorne Manor and nearby Penndel and Hulmeville have homes that were built long before modern plumbing codes.
                Many have been updated in pieces over the decades.
              </p>
              <CheckList
                className="mt-6"
                items={[
                  "Cast iron drain stacks that rust through from the inside",
                  "Galvanized supply pipe that narrows and lowers pressure",
                  "Old repairs that mixed materials without the right fittings",
                  "Older sewer laterals that roots have found",
                ]}
              />
            </div>
            <div>
              <h3 className="font-display text-h3 font-extrabold text-navy">Middletown neighborhoods</h3>
              <p className="mt-3 text-muted">
                Much of the area with a Langhorne address sits in Middletown Township, with subdivisions built from the 1950s on. Plumbing there is
                newer, but it is now old enough to need attention.
              </p>
              <CheckList
                className="mt-6"
                items={[
                  "Water heaters on their second or third replacement",
                  "Boilers with tired pumps and expansion tanks",
                  "Running and leaking toilets, worn shutoff valves",
                  "Main lines slowed by grease and roots",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Restoration note with review */}
      <section aria-labelledby="lh-finish" className="section-y border-y border-line bg-surface">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="lh-finish"
              title="Finished properly, down to the driveway patch"
              intro="The photo at the top shows the end of a dig: the crew compacting the base before the driveway is patched, with the van parked out front."
            />
            <p className="mt-6 max-w-xl text-muted">
              A sewer or water line repair is not done when the new pipe is in. It is done when the ground is compacted and the surface is back.
              That is how every{" "}
              <Link href="/sewer-line-repair" className="font-semibold text-brand underline underline-offset-4">
                sewer line repair
              </Link>{" "}
              and{" "}
              <Link href="/water-line-replacement" className="font-semibold text-brand underline underline-offset-4">
                water line replacement
              </Link>{" "}
              ends.
            </p>
          </div>
          <QuoteBlock id="second-opinion-sewer" />
        </div>
      </section>

      <section aria-labelledby="lh-faq" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="lh-faq" title="Langhorne questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <GuidesFor path={PATH} />

      <CtaBand
        title="Old house, new problem? Call the shop."
        text="Call for anything urgent in Langhorne, or send a request with what is going on and we will get back to you as soon as possible."
      />

      <section aria-labelledby="lh-related" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="lh-related" className="text-h2 font-extrabold wide text-navy">
            Nearby towns
          </h2>
          <div className="mt-10">
            <LinkIndex
              items={[
                { label: "Levittown", href: "/service-areas/levittown", blurb: "Lower Bucks slab homes, just south." },
                { label: "Bensalem", href: "/service-areas/bensalem", blurb: "Across the Neshaminy Creek." },
                { label: "Bucks County", href: "/service-areas/bucks-county", blurb: "Every town we cover in the county." },
                { label: "Leak Detection", href: "/leak-detection", blurb: "Finding leaks in older walls and floors." },
              ]}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema({
            name: "Plumbing in Langhorne, PA",
            serviceType: "Plumbing, heating and jet drain cleaning",
            description: DESCRIPTION,
            path: PATH,
            area: { type: "City", name: "Langhorne, PA", places: ["Langhorne Manor", "Penndel", "Hulmeville", "Middletown Township"] },
          }),
          faqSchema(faqs),
        ]}
      />
    </>
  );
}
