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

const post = getPost("tank-or-tankless-water-heater");
export const metadata = postMetadata(post);

const toc = [
  { id: "how-they-work", label: "How each one works" },
  { id: "compare", label: "Side by side" },
  { id: "winter", label: "The winter sizing problem" },
  { id: "hidden-costs", label: "Costs people forget" },
  { id: "install-day", label: "Installation day" },
  { id: "who-fits", label: "Which one fits you" },
];

const faqs: Faq[] = [
  {
    q: "Does a tankless water heater save money?",
    a: "It avoids the heat a tank loses while sitting idle, so energy use is usually lower. Whether that pays back the higher installation cost depends on how much hot water you use, your fuel and what the installation involves.",
  },
  {
    q: "Can a tankless heater run two showers at once?",
    a: "If it is sized for that. A unit sized for one shower and a sink will struggle with two showers in winter. Sizing for your real peak use is the whole job.",
  },
  {
    q: "Do tankless heaters work in a power outage?",
    a: "Most gas tankless units need electricity for their controls and fan, so they stop when the power goes out. Many gas tank heaters with a standing pilot keep working.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        {/* Navy header band */}
        <header className="on-navy bg-navy">
          <div className="container-site py-12 sm:py-16 lg:py-20">
            <Breadcrumbs
              tone="navy"
              items={[
                { name: "Plumbing Guides", path: "/blog" },
                { name: "Tank or Tankless", path: `/blog/${post.slug}` },
              ]}
            />
            <h1 className="text-display mt-6 max-w-4xl font-black wide text-white">{post.title}</h1>
            <p className="text-lead mt-6 max-w-2xl text-on-navy">{post.excerpt}</p>
            <div className="mt-8">
              <PostMeta post={post} tone="navy" />
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              When a water heater fails, the first question is usually whether to replace it with the same thing or switch to tankless. Both are
              good choices for the right house. Neither is right for every house. Here is how they actually compare, without the sales pitch.
            </p>

            <h2 id="how-they-work">How each one works</h2>
            <p>
              A <strong>tank water heater</strong> keeps 40, 50 or more gallons of water hot all day, ready for whenever you open a faucet. When the
              hot water is used up, you wait while the tank heats a fresh batch.
            </p>
            <p>
              A <strong>tankless water heater</strong> holds almost no water. When you open a hot faucet, a burner or electric element fires and heats
              the water as it flows through a heat exchanger. It does not run out, but it can only heat so many gallons per minute at once.
            </p>

            <figure className="not-prose">
              <PhotoFrame photo={photos.heaterRoom} aspect="16 / 10" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">
                Both at once: two storage tanks and three wall-mounted tankless units piped together in a commercial basement.
              </figcaption>
            </figure>

            <h2 id="compare">Tank and tankless, side by side</h2>
            <div className="not-prose overflow-x-auto rounded-md border border-line">
              <table className="w-full min-w-[34rem] text-left text-[0.98rem]">
                <caption className="sr-only">Tank and tankless water heaters compared</caption>
                <thead className="bg-surface text-navy">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-bold" />
                    <th scope="col" className="px-5 py-3 font-bold">Tank</th>
                    <th scope="col" className="px-5 py-3 font-bold text-brand">Tankless</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ["Hot water supply", "Runs out, then recovers", "Continuous, up to its flow limit"],
                    ["Upfront cost", "Lower", "Higher"],
                    ["Installation", "Usually a direct swap", "Often new gas line, venting and wiring"],
                    ["Floor space", "Large cylinder", "Small cabinet on the wall"],
                    ["Energy while idle", "Some heat lost all day", "Close to none"],
                    ["Yearly care", "Flush the tank", "Descale the heat exchanger"],
                    ["Typical life", "About 8 to 12 years", "Often longer with descaling"],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="align-top">
                      <th scope="row" className="px-5 py-3.5 font-semibold text-ink">{k}</th>
                      <td className="px-5 py-3.5 text-muted">{a}</td>
                      <td className="px-5 py-3.5 text-ink">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="winter">The winter sizing problem nobody mentions</h2>
            <p>
              A tankless heater is rated by how many gallons per minute it can heat by a certain number of degrees. That number matters a lot here,
              because the water coming into a house in Bucks County or Philadelphia is far colder in January than in July.
            </p>
            <p>
              The physics is simple: the bigger the temperature rise, the fewer gallons per minute the unit can deliver. A heater that has to raise
              water by 75 degrees in winter delivers roughly half the flow it could manage with a 35 degree rise. A unit that feels generous in
              summer can fall short on a February morning when two showers and the dishwasher run together.
            </p>
            <p>
              So sizing starts with your coldest incoming water and the fixtures you realistically use at the same time. A modern shower head uses
              around 2 gallons per minute. Add up the ones that run together at your busiest moment, then size for that at a winter temperature rise.
            </p>

            <h2 id="hidden-costs">The costs people forget</h2>
            <p>The price of the unit is only part of a tankless installation. Plan for these too:</p>
            <ul>
              <li>
                <strong>Gas line size.</strong> A gas tankless unit at full fire can draw several times what a tank heater does. Many homes need a
                larger line from the meter.
              </li>
              <li>
                <strong>Venting.</strong> Tankless units usually need their own vent run to an outside wall or the roof, with its own clearances.
              </li>
              <li>
                <strong>Electrical.</strong> Gas units need power for controls and fans. Electric tankless units can need a very large electrical
                service, which rules them out in many older homes.
              </li>
              <li>
                <strong>Descaling.</strong> Hard water leaves scale in the heat exchanger. A yearly flush keeps a unit efficient and out of error
                codes.
              </li>
            </ul>
            <p>
              None of these are reasons to avoid tankless. They are reasons to get a real quote for your house rather than a price for the box.
            </p>

            <h2 id="install-day">What installation looks like for each</h2>
            <p>
              Replacing a tank with a tank is usually the simpler day. The old heater is drained and carried out, the new one goes in the same
              spot, and the water, gas or electric and venting connections are made to fit. Most of the planning is about getting the right size
              and making sure the venting and relief valve piping are correct.
            </p>
            <p>
              Switching to tankless takes more planning. The unit hangs on a wall, so there has to be a suitable spot with room around it for
              service. The gas line may need to be upsized from the meter. A new vent run goes out through a wall or the roof. Isolation valves are
              usually added so the unit can be descaled later without shutting off water to the whole house. It is more work up front, but done
              properly it gives you a system that is easy to maintain for years.
            </p>
            <p>
              In both cases the old heater leaves with the crew, and the new one is filled and checked for leaks, venting and temperature before
              anyone calls it done.
            </p>

            <h2 id="who-fits">Which one fits your home</h2>
            <div className="not-prose grid gap-5 sm:grid-cols-2">
              <div className="rounded-md border border-line p-6">
                <p className="font-display text-lg font-extrabold text-navy">A tank probably fits if</p>
                <ul className="mt-3 space-y-2 text-[0.98rem] text-muted">
                  <li>Your current tank keeps up most of the time</li>
                  <li>You want the simplest, lowest-cost replacement</li>
                  <li>The gas line or electrical service would need major work</li>
                  <li>You want hot water during a power outage</li>
                </ul>
              </div>
              <div className="rounded-md border-2 border-brand bg-brand-50 p-6">
                <p className="font-display text-lg font-extrabold text-brand">Tankless probably fits if</p>
                <ul className="mt-3 space-y-2 text-[0.98rem] text-ink">
                  <li>You run out of hot water regularly</li>
                  <li>You need the floor space back</li>
                  <li>You plan to stay in the house for many years</li>
                  <li>Your gas line and venting can support it</li>
                </ul>
              </div>
            </div>
            <p>
              Not sure which side you are on? Our pages on <Link href="/tankless-water-heaters">tankless water heaters</Link> and{" "}
              <Link href="/water-heater-repair">tank water heater replacement</Link> go into each option. If your current heater is getting on in
              years, read <Link href="/blog/how-long-does-a-water-heater-last">how long a water heater lasts</Link> before you decide when to switch.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line bg-surface">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Quick answers
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Want a straight answer for your house?"
        text="Send the size and fuel of your current heater and how many bathrooms you have. We will tell you which option fits and what installing it involves."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Tankless Water Heaters", href: "/tankless-water-heaters", blurb: "Installed, sized and serviced." },
          { label: "Water Heater Repair and Replacement", href: "/water-heater-repair", blurb: "Gas and electric tank heaters." },
          { label: "Restaurant Plumbing", href: "/restaurant-plumbing", blurb: "High-capacity hot water for kitchens." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
