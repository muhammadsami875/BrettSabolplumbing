import Link from "next/link";
import { AlertTriangle, Flame, Gauge, Zap } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("no-hot-water-what-to-check");
export const metadata = postMetadata(post);

const toc = [
  { id: "first", label: "Two questions first" },
  { id: "gas", label: "Gas tank heaters" },
  { id: "electric", label: "Electric tank heaters" },
  { id: "tankless", label: "Tankless heaters" },
  { id: "boiler", label: "Hot water from a boiler" },
  { id: "symptoms", label: "What the symptom tells you" },
  { id: "winter", label: "Why it happens in winter" },
  { id: "call", label: "What to tell the plumber" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "No Hot Water", path: `/blog/${post.slug}` }]} />
            <h1 className="text-display mt-6 max-w-4xl font-black wide text-navy">{post.title}</h1>
            <div className="mt-6">
              <PostMeta post={post} />
            </div>
            <nav aria-label="Pick your heater" className="mt-9 grid gap-3 sm:grid-cols-3">
              {[
                { href: "#gas", icon: Flame, t: "Gas tank", d: "A burner and a flue pipe on top" },
                { href: "#electric", icon: Zap, t: "Electric tank", d: "A cable in, and no flue" },
                { href: "#tankless", icon: Gauge, t: "Tankless", d: "A cabinet on the wall" },
              ].map(({ href, icon: Icon, t, d }) => (
                <a key={href} href={href} className="flex items-center gap-4 rounded-md border border-line bg-surface p-5 transition-colors hover:border-brand">
                  <Icon aria-hidden className="size-7 shrink-0 text-red" strokeWidth={1.9} />
                  <span>
                    <span className="block font-display text-lg font-extrabold text-navy">{t}</span>
                    <span className="block text-sm text-muted">{d}</span>
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              A cold shower on a December morning is a bad way to start the day. Before you call anyone, a few safe checks can tell you whether this
              is a tripped breaker, a pilot light or a heater that has reached the end. None of them need tools, and none of them ask you to open the
              heater up.
            </p>
            <div className="not-prose flex gap-4 rounded-md border-2 border-red bg-red-50 p-6">
              <AlertTriangle aria-hidden className="mt-0.5 size-6 shrink-0 text-red" strokeWidth={2.2} />
              <p className="text-ink">
                <strong className="text-navy">Smell gas? Stop here.</strong> Leave the house without touching switches, then call your gas utility or
                911 from outside. If there is water spreading around the heater, skip ahead and shut it down first.
              </p>
            </div>

            <h2 id="first">Two questions to answer first</h2>
            <p>
              <strong>Is it every faucet or only one?</strong> Try the kitchen, a bathroom sink and the shower. If only the shower is cold, the heater
              is probably fine and the mixing valve in the shower is worn.
            </p>
            <p>
              <strong>Is it stone cold or just lukewarm?</strong> Stone cold means the heater is not heating at all. Lukewarm, or hot for three
              minutes and then cold, means it is heating a little. Those have different causes, so remember which one you have.
            </p>

            <h2 id="gas">Gas tank water heaters</h2>
            <ol>
              <li>Check that other gas appliances work. If the stove will not light either, the problem is the gas supply, not the heater.</li>
              <li>Look at the control near the bottom of the tank. It should be on, not set to pilot or off. Many newer controls have a small status light.</li>
              <li>Look through the little window near the base for a flame. A steady pilot is good. No flame means the pilot or igniter is out.</li>
              <li>If the label on your heater gives relighting steps, follow them exactly, once or twice at most.</li>
            </ol>
            <p>
              A pilot that lights and then goes out again usually has a worn thermocouple or flame sensor. That is a repair, not a new heater. Do not
              keep trying to relight it. If the flame is yellow and lazy instead of blue, or you see soot, turn the heater off and call. That can mean
              it is not burning or venting safely.
            </p>

            <h2 id="electric">Electric tank water heaters</h2>
            <ol>
              <li>Find the breaker for the water heater. It is usually a double one. If it has tripped, switch it fully off and then on, one time.</li>
              <li>Wait. An electric tank can take an hour or more to heat from cold.</li>
              <li>If the breaker trips again, leave it off. Something is shorting, and that is not a job for a second try.</li>
            </ol>
            <p>
              Electric heaters have two elements, one high and one low. When the lower one burns out, you get a short burst of hot water and then cold.
              When the upper one fails, you usually get none. There is also a safety cutoff behind the cover panel. We suggest leaving that panel
              closed. The wiring behind it carries enough current to kill, and a cutoff that has tripped did so for a reason.
            </p>

            <figure className="not-prose">
              <PhotoFrame photo={photos.homeWaterHeater} aspect="4 / 3" position="50% 35%" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">An electric tank heater. The rating label on the side shows its age and size.</figcaption>
            </figure>

            <h2 id="tankless">Tankless water heaters</h2>
            <p>
              Look at the screen. Most units show an error code when they shut down, and the list of codes is often inside the front cover or in the
              manual. Write the code down before you do anything else, because it saves a lot of time on the phone.
            </p>
            <ul>
              <li>Check that the unit has power. Even a gas tankless heater needs electricity.</li>
              <li>Make sure snow, leaves or a bird nest is not blocking the vent outside.</li>
              <li>Open one hot faucet all the way. A trickle may not be enough flow to start the burner.</li>
            </ul>
            <p>
              Water that swings between hot and cold often points to scale inside the heat exchanger. Regular descaling prevents that. See{" "}
              <Link href="/tankless-water-heaters">tankless water heaters</Link>.
            </p>

            <h2 id="boiler">When the boiler makes your hot water</h2>
            <p>
              Some homes around here have no separate water heater. The boiler heats the taps too, through a coil or a tank beside it. If you have lost
              heat and hot water together, start with the boiler. Our guide to{" "}
              <Link href="/blog/why-is-my-boiler-losing-pressure">low boiler pressure</Link> covers what the gauge should read.
            </p>

            <h2 id="symptoms">What the symptom usually means</h2>
            <div className="not-prose divide-y divide-line rounded-md border border-line">
              {[
                ["Hot for a few minutes, then cold", "Failed lower element, heavy sediment or a broken dip tube"],
                ["Never quite hot enough", "Thermostat set low, a weak element or a heater too small for the house"],
                ["Rumbling before it went cold", "Sediment on the bottom of the tank"],
                ["Rusty hot water, clear cold water", "The tank is corroding inside and near the end"],
                ["Puddle around the base", "A leaking fitting if you are lucky, a failed tank if not"],
              ].map(([a, b]) => (
                <div key={a} className="grid gap-1 px-5 py-4 sm:grid-cols-2 sm:gap-6">
                  <p className="font-display font-bold text-navy">{a}</p>
                  <p className="text-[0.97rem] text-muted">{b}</p>
                </div>
              ))}
            </div>
            <p>
              If yours is leaking, close the cold water valve on top of the tank, then turn the gas control to off or switch off the breaker. That
              limits the mess while you wait.
            </p>

            <h2 id="winter">Why water heaters seem to fail in winter</h2>
            <p>
              They work harder. The water coming into a house in Feasterville, Bensalem or Northeast Philadelphia is far colder in January than in
              July, so every tank takes longer to heat. A heater with a weak element or a thick layer of sediment can hide it all summer and get found
              out in the first cold week. If yours is past ten years old and struggling now, read{" "}
              <Link href="/blog/how-long-does-a-water-heater-last">how long a water heater lasts</Link> before you pay for a big repair.
            </p>

            <h2 id="call">What to tell the plumber</h2>
            <p>These five details often decide what gets loaded on the truck:</p>
            <ul>
              <li>Gas, electric or tankless</li>
              <li>The size in gallons and the brand, from the label</li>
              <li>The age, or the serial number if you cannot find a date</li>
              <li>Stone cold, lukewarm or running out early</li>
              <li>Any water on the floor, error code or odd noise</li>
            </ul>
            <p>
              A clear photo of the label and one of the whole heater covers most of it. Then call{" "}
              <a href="tel:+12156663086">215.666.3086</a>. Our <Link href="/water-heater-repair">water heater repair</Link> page explains which
              problems are worth fixing and which are not.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="No hot water questions"
        faqs={[
          { q: "How long does a water heater take to recover?", a: "A gas tank often reheats in under an hour. An electric tank of the same size can take an hour or two. If you have reset something, give it that long before deciding it has not worked." },
          { q: "Is no hot water an emergency?", a: "On its own, usually not. It becomes one if the heater is leaking, you smell gas, or the heat has gone out as well in freezing weather. Our [emergency plumber](/emergency-plumber) line is answered 24 hours." },
          { q: "Why did I lose hot water right after plumbing work?", a: "The water may have been shut off with the heater still on, which can trip a safety cutoff or burn out an electric element. A valve at the heater may also have been left closed. Tell whoever did the work." },
        ]}
        cta={{ title: "Still no hot water? Call the shop.", text: "Have the label handy if you can. We repair gas and electric tank heaters and tankless units, and will tell you plainly when a new one makes more sense." }}
        services={[
          { label: "Water Heater Repair and Replacement", href: "/water-heater-repair", blurb: "Gas and electric tank heaters." },
          { label: "Tankless Water Heaters", href: "/tankless-water-heaters", blurb: "Error codes, descaling and installs." },
          { label: "Plumber in Feasterville-Trevose", href: "/service-areas/feasterville-trevose", blurb: "The shop is on Philmont Avenue." },
        ]}
      />
    </>
  );
}
