import Link from "next/link";
import { Check, X } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FlowSteps } from "@/components/motion/PipeProgress";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("boiler-service-visit-what-happens");
export const metadata = postMetadata(post);

const toc = [
  { id: "why", label: "Why bother if it works?" },
  { id: "visit", label: "What gets checked" },
  { id: "when", label: "When to book it" },
  { id: "yourself", label: "What you can do yourself" },
  { id: "signs", label: "Signs it cannot wait" },
  { id: "older", label: "Older boilers and older homes" },
  { id: "prepare", label: "Before we arrive" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16 lg:py-16">
            <PhotoFrame photo={photos.radiant} aspect="3 / 4" position="45% 80%" priority sizes="(min-width: 1024px) 360px, 92vw" className="order-2 mx-auto w-full max-w-[21rem] lg:order-1 lg:ml-0" />
            <div className="order-1 self-center lg:order-2">
              <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Boiler Service Visit", path: `/blog/${post.slug}` }]} />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-muted">{post.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Most people think about their boiler twice a year: the first cold night, when they hope it starts, and the night it does not. In between
              it sits in the basement doing its job quietly. That is what hot-water heat is good at, and it is also why small problems go unnoticed
              until the coldest week of January.
            </p>
            <p>A service visit is how you find those small problems on a Tuesday in October. Here is what happens during one, in plain terms.</p>

            <h2 id="why">Why service a boiler that works?</h2>
            <p>
              Three reasons. The first is safety. A gas boiler burns fuel inside your house, and the exhaust has to leave through the vent. Carbon
              monoxide has no smell, so nobody notices a venting problem by accident.
            </p>
            <p>
              The second is timing. Pumps, expansion tanks and valves wear slowly and give warnings. Replacing one on a mild day is routine. Replacing
              it at ten at night with the house at 52 degrees is not. The third is cost. A boiler that is dirty or running at the wrong pressure burns
              more gas for the same heat.
            </p>

            <h2 id="visit">What gets checked, step by step</h2>
            <div className="not-prose">
              <FlowSteps
                steps={[
                  { title: "Listen and look", text: "How does it start? Any banging, rumbling or short bursts of running? Is there rust, scale or damp on or under the boiler?" },
                  { title: "Pressure and temperature", text: "The gauge is read cold and then hot. A healthy system rises a little as it heats. A big jump points to the expansion tank." },
                  { title: "Burner and vent", text: "The flame, burner area and vent pipe are checked for soot, rust and gaps, because that is how exhaust gets into a house." },
                  { title: "Safety controls", text: "The relief valve, the high limit and the low water cutoff, where there is one, are checked. These shut things down when something goes wrong." },
                  { title: "Pump, zones and air", text: "Each zone is called for heat to see that its valve opens and the pump moves water. Trapped air is bled out." },
                  { title: "Straight talk", text: "You hear what is fine, what is wearing and what needs doing now, so you can plan instead of guess." },
                ]}
              />
            </div>

            <h2 id="when">When to book it, and how often</h2>
            <p>
              Once a year suits most gas boilers, and many manufacturers ask for it as a warranty condition. Check your manual. Late summer and early
              fall are best. If parts are needed there is time to get them, and nobody is cold while they wait.
            </p>
            <p>
              Reading this in the middle of winter? It is still worth doing if the boiler has not been looked at in years, or if you moved in recently
              and have no idea. A check in December is a lot better than a breakdown in February.
            </p>

            <h2 id="yourself">What you can do yourself</h2>
            <div className="not-prose grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-surface p-6">
                <p className="font-display text-lg font-extrabold text-navy">Safe for anyone</p>
                <ul className="mt-4 space-y-2.5 text-[0.97rem]">
                  {["Read the gauge once a month and write it down", "Bleed a radiator that is cold at the top", "Keep boxes and laundry away from the boiler", "Test carbon monoxide alarms on every floor", "Look for new drips or stains around valves"].map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-line p-6">
                <p className="font-display text-lg font-extrabold text-navy">Leave to a plumber</p>
                <ul className="mt-4 space-y-2.5 text-[0.97rem]">
                  {["Anything inside the burner compartment", "Adjusting gas pressure or controls", "Replacing or capping a relief valve", "Moving or patching the vent pipe", "Pressing reset over and over"].map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <X aria-hidden className="mt-1 size-4 shrink-0 text-red" strokeWidth={3} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p>
              That gauge reading is the most useful habit on the list. If the number drifts down week after week, water is getting out somewhere. Our
              guide to a <Link href="/blog/why-is-my-boiler-losing-pressure">boiler losing pressure</Link> explains the usual reasons.
            </p>

            <h2 id="signs">Signs it should not wait for the yearly visit</h2>
            <ul>
              <li>
                <strong>A carbon monoxide alarm.</strong> Get everyone out and call 911 or your gas utility from outside. The boiler comes later.
              </li>
              <li>
                <strong>Water on the floor</strong> or a relief valve pipe that drips every time the boiler runs.
              </li>
              <li>
                <strong>Rumbling like a kettle.</strong> Scale or sludge in the boiler is overheating the water.
              </li>
              <li>
                <strong>Soot or scorch marks</strong> on or near the boiler.
              </li>
              <li>
                <strong>One zone that stays cold</strong> while the others are fine. See <Link href="/boiler-repair">boiler repair</Link> for what
                that usually means.
              </li>
              <li>
                <strong>Constant starting and stopping.</strong> Short cycling wears parts out fast.
              </li>
            </ul>

            <h2 id="older">Older boilers in older homes</h2>
            <p>
              Cast iron boilers in Huntingdon Valley, Abington and Langhorne can be older than the people who own the house, and many are still sound. A
              good service visit does not treat age as a fault. It asks whether the boiler is safe, whether parts can still be had and whether repairs
              are becoming a yearly event.
            </p>
            <p>
              Postwar homes have their own version. In Levittown, some houses still heat through tubing set in the concrete floor. There the boiler may
              be fine while the floor loses water, so pressure readings over a few weeks matter even more. Our{" "}
              <Link href="/radiant-heating">radiant heating</Link> page covers that case.
            </p>
            <p>
              One note on scope. We work on hot-water boilers, the piping and radiant loops they feed, and water heaters. If warm air blows out of
              vents in your home, you have a furnace, and an HVAC company is who you want.
            </p>

            <h2 id="prepare">Before we arrive</h2>
            <ol>
              <li>Clear about three feet around the boiler so every side can be reached.</li>
              <li>Write down the gauge reading with the system cold.</li>
              <li>List any rooms that heat slowly or not at all.</li>
              <li>Find the paperwork from the last service or repair, if there is any.</li>
              <li>Know where the boiler&apos;s switch and the thermostats are.</li>
            </ol>
            <p>
              Those five things save a lot of detective work. To set up a visit, call{" "}
              <a href="tel:+12156663086">215.666.3086</a> or <Link href="/contact#quote">send a request</Link>.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Boiler service questions"
        faqs={[
          { q: "Should a boiler be drained every year?", a: "A closed hot-water system generally should not be. Fresh water brings in oxygen and minerals that corrode it from inside. Draining is for repairs or when the water is badly contaminated, not a routine step." },
          { q: "Do I still need a visit if I bleed the radiators myself?", a: "Yes. Bleeding helps rooms heat evenly, but it does not check the burner, the vent or the safety controls, and those are the parts that protect the people in the house." },
          { q: "Can you service the boiler and the water heater together?", a: "Yes. They are usually side by side in the basement, and it makes sense to look at both. See [water heater repair](/water-heater-repair)." },
        ]}
        cta={{ title: "Has anyone looked at your boiler lately?", text: "Call the shop or send a request with the make of the boiler and what the gauge reads. For no heat in freezing weather, emergency service is available 24 hours." }}
        services={[
          { label: "Boiler Repair", href: "/boiler-repair", blurb: "Pumps, valves, expansion tanks and pressure." },
          { label: "Radiant Heating", href: "/radiant-heating", blurb: "Floor heat, manifolds and slab systems." },
          { label: "Plumber in Huntingdon Valley", href: "/service-areas/huntingdon-valley", blurb: "Radiators, baseboard and older homes." },
        ]}
      />
    </>
  );
}
