import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostAside, PostMeta, PostRelated, PostSchema, postMetadata } from "@/components/blog/PostParts";

const post = getPost("how-long-does-a-water-heater-last");
export const metadata = postMetadata(post);

const toc = [
  { id: "short-answer", label: "The short answer" },
  { id: "find-the-age", label: "How to find your heater's age" },
  { id: "what-shortens", label: "What shortens a heater's life" },
  { id: "warning-signs", label: "Five signs it is near the end" },
  { id: "repair-or-replace", label: "Repair or replace" },
  { id: "make-it-last", label: "Making the next one last" },
  { id: "plan-ahead", label: "Planning the replacement" },
];

const faqs: Faq[] = [
  {
    q: "Can a water heater last 20 years?",
    a: "Some tank heaters do, especially with soft water, a replaced anode rod and regular flushing. Most do not. Treat anything past 12 years as living on borrowed time and keep an eye on the base for water.",
  },
  {
    q: "Does an electric water heater last longer than a gas one?",
    a: "Electric tanks often last a little longer because there is no burner heating the bottom of the tank, but the difference is small next to water quality and maintenance.",
  },
  {
    q: "Is it worth replacing the anode rod on an old heater?",
    a: "On a heater under about six years old, yes, it can add years. On a heater that is already rusting inside, a new anode will not undo the damage.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs
                items={[
                  { name: "Plumbing Guides", path: "/blog" },
                  { name: "Water Heater Lifespan", path: `/blog/${post.slug}` },
                ]}
              />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <PhotoFrame photo={photos.homeWaterHeater} aspect="4 / 5" priority sizes="(min-width: 1024px) 360px, 92vw" className="mx-auto w-full max-w-[22rem] lg:mr-0" />
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <div id="short-answer" className="not-prose scroll-mt-28 rounded-md border-l-4 border-brand bg-brand-50 p-6">
              <p className="font-display text-lg font-extrabold text-navy">The short answer</p>
              <p className="mt-2 text-ink">
                A typical tank water heater lasts about 8 to 12 years. Tankless units often last longer when they are descaled regularly. Water
                quality, maintenance and how hard the heater works decide where yours lands in that range.
              </p>
            </div>

            <p>
              Water heaters do not usually announce that they are about to quit. They work fine for years, then one morning the shower runs cold or
              there is a puddle spreading across the basement floor. Knowing roughly how old yours is, and what the early warning signs look like,
              lets you replace it on your schedule instead of on a holiday weekend.
            </p>

            <h2 id="find-the-age">How to find your water heater&apos;s age</h2>
            <p>
              Every water heater has a rating label on the side of the tank. Some show the manufacture date outright. Most hide it in the serial
              number, usually in the first few characters as a year and a month or week. A label that reads something like a two-digit year followed
              by a week number is common, while other brands use a letter code for the month.
            </p>
            <p>
              If the code is not obvious, search the brand name with the words &quot;serial number date&quot;. Most manufacturers publish a chart.
              You can also look for an installation sticker or a date written on the tank by whoever put it in. When we come out for a repair, the
              age is one of the first things we check, because it changes the advice.
            </p>

            <h2 id="what-shortens">What shortens a water heater&apos;s life</h2>
            <p>Two heaters of the same model can fail years apart. These are the usual reasons.</p>
            <ul>
              <li>
                <strong>Sediment.</strong> Minerals in the water settle on the bottom of the tank. On a gas heater, that layer makes the burner work
                harder and overheats the steel. It is also what causes the rumbling and popping some heaters make.
              </li>
              <li>
                <strong>A used-up anode rod.</strong> Every tank has a metal rod that corrodes on purpose so the tank does not. Once it is gone, the
                tank itself starts to rust from the inside.
              </li>
              <li>
                <strong>A high temperature setting.</strong> Hotter water speeds up corrosion and scale. The U.S. Department of Energy suggests 120
                degrees for most homes, which also lowers the risk of scalding.
              </li>
              <li>
                <strong>High water pressure and thermal expansion.</strong> Water expands as it heats. Without somewhere for that extra volume to go,
                pressure spikes stress the tank and fittings every time the burner fires.
              </li>
              <li>
                <strong>Heavy use.</strong> A heater sized too small for the household runs almost constantly and wears out sooner.
              </li>
            </ul>

            <h2 id="warning-signs">Five signs your water heater is near the end</h2>
            <ol>
              <li>
                <strong>It is past ten years old.</strong> Age alone is not a reason to replace it, but it is a reason to start planning.
              </li>
              <li>
                <strong>Rusty or brown hot water.</strong> If the cold water is clear and only the hot is discolored, the inside of the tank is likely
                corroding.
              </li>
              <li>
                <strong>Rumbling, popping or banging.</strong> Heavy sediment that flushing can no longer clear.
              </li>
              <li>
                <strong>Water around the base.</strong> Check whether it is coming from a fitting or valve, which can be repaired, or from the tank
                itself, which cannot.
              </li>
              <li>
                <strong>Hot water runs out faster than it used to.</strong> On an older tank, sediment may be taking up the space where hot water
                should be.
              </li>
            </ol>

            <figure className="not-prose">
              <PhotoFrame photo={photos.heaterRoom} aspect="16 / 10" sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">
                Bigger buildings run several heaters together, so one can be serviced while the others carry the load.
              </figcaption>
            </figure>

            <h2 id="repair-or-replace">Repair or replace?</h2>
            <p>
              Many water heater problems are parts, not tanks. On a gas heater, the thermocouple or flame sensor, the gas control valve and the
              burner can all be replaced. On an electric heater, elements and thermostats are inexpensive and quick to swap. On a heater that is
              only a few years old, those repairs almost always make sense.
            </p>
            <p>The math changes with age. A simple way to think about it:</p>
            <ul>
              <li>Under about six years old: repair it.</li>
              <li>Six to ten years: a small repair is fine. A large one, or a second repair in a year, points toward replacement.</li>
              <li>Over ten years, or any leak from the tank itself: plan the replacement.</li>
            </ul>
            <p>
              Our page on <Link href="/water-heater-repair">water heater repair and replacement</Link> lays out the common symptoms and what each one
              usually means.
            </p>

            <h2 id="make-it-last">How to make the next one last longer</h2>
            <ul>
              <li>Flush the tank once a year to clear sediment. More often if you see white flakes in faucet aerators.</li>
              <li>Have the anode rod checked every few years and replaced before it is fully used up.</li>
              <li>Set the temperature to around 120 degrees unless you have a specific reason to go higher.</li>
              <li>Test the relief valve once a year by lifting the lever briefly. If it drips afterwards, have it replaced.</li>
              <li>Keep the area around a gas heater clear so it gets enough air to burn cleanly.</li>
            </ul>

            <h2 id="plan-ahead">Planning the replacement</h2>
            <p>
              The best time to choose a new water heater is before the old one fails. You have time to think about size, fuel and whether a{" "}
              <Link href="/tankless-water-heaters">tankless water heater</Link> fits your home, instead of taking whatever can be installed today.
              Our guide to <Link href="/blog/tank-or-tankless-water-heater">choosing between tank and tankless</Link> walks through the trade-offs.
            </p>
            <p>
              When the day comes, a replacement means draining and removing the old heater, setting the new one, connecting it with new fittings and
              a properly piped relief line, and checking the venting on gas units. It is usually a single visit.
            </p>
            <p>
              If your heater is leaking right now, close the cold water valve on top, turn off the gas or the breaker, and call{" "}
              <a href="tel:+12156663086">215.666.3086</a>. Emergency service is available 24 hours.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              More questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Water heater getting old? Plan the next one now."
        text="Send a request with the age and size of your current heater, or call the shop. We will tell you whether to repair it or start planning a replacement."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Water Heater Repair and Replacement", href: "/water-heater-repair", blurb: "Gas and electric tanks, repaired or replaced." },
          { label: "Tankless Water Heaters", href: "/tankless-water-heaters", blurb: "On-demand hot water, sized for winter." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
