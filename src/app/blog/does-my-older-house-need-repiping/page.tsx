import Link from "next/link";
import { Coins, Magnet } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("does-my-older-house-need-repiping");
export const metadata = postMetadata(post);

const toc = [
  { id: "identify", label: "Find out what pipe you have" },
  { id: "age", label: "What the age of the house suggests" },
  { id: "signs", label: "Signs the pipe is failing" },
  { id: "partial", label: "Part of it or all of it?" },
  { id: "job", label: "What the job is like" },
  { id: "material", label: "Copper or PEX" },
  { id: "timing", label: "Good times to do it" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="on-navy bg-navy">
          <div className="container-site py-12 sm:py-16">
            <Breadcrumbs tone="navy" items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Repiping an Older House", path: `/blog/${post.slug}` }]} />
            <h1 className="text-display mt-6 max-w-4xl font-black wide text-white">{post.title}</h1>
            <div className="mt-7">
              <PostMeta post={post} tone="navy" />
            </div>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-3">
              {[
                ["Probably yes", "Galvanized steel with weak pressure or rusty water throughout the house"],
                ["Maybe part of it", "Copper that has leaked twice or more, or a mix of old and new pipe"],
                ["Probably not", "Sound copper or PEX, one leak, and good pressure everywhere"],
              ].map(([a, b]) => (
                <div key={a} className="bg-navy-800 p-6">
                  <dt className="font-display text-lg font-extrabold text-white">{a}</dt>
                  <dd className="mt-2 text-[0.97rem] text-on-navy">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              &quot;You need to repipe the whole house&quot; is one of the more frightening things a homeowner can hear. Sometimes it is true. Quite
              often it is half true, and replacing two or three bad runs would solve the problem for years. Before you agree to anything, spend ten
              minutes in the basement finding out what you own.
            </p>

            <h2 id="identify">Find out what pipe you have, with a magnet and a coin</h2>
            <p>
              Go to where the water line comes through the basement wall and pick a clean spot on the pipe. Then follow the pipes as far as you can see,
              because many houses have more than one kind.
            </p>
            <div className="not-prose grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-surface p-6">
                <Magnet aria-hidden className="size-7 text-red" />
                <p className="mt-3 font-display text-lg font-extrabold text-navy">A magnet sticks</p>
                <p className="mt-2 text-[0.97rem] text-muted">
                  Galvanized steel. Dull gray, joined with threaded fittings. This is the one that rusts shut from the inside.
                </p>
              </div>
              <div className="rounded-md border border-line bg-surface p-6">
                <Coins aria-hidden className="size-7 text-red" />
                <p className="mt-3 font-display text-lg font-extrabold text-navy">A magnet does not stick</p>
                <p className="mt-2 text-[0.97rem] text-muted">
                  Scratch gently with a coin. Penny orange is copper. Bright silver from soft gray pipe is lead, so do not keep scraping. Flexible red,
                  blue or white tubing is PEX.
                </p>
              </div>
            </div>
            <p>
              Gray flexible plastic with plastic or metal rings is a different story. It may be polybutylene, sold from the late 1970s to the
              mid-1990s and known for failing without much warning. If you think you have it, get it looked at even if nothing leaks.
            </p>
            <p>
              If you find lead where the line enters, that is the service line, not the house piping. Call your water supplier and see our{" "}
              <Link href="/water-line-replacement">water line replacement</Link> page.
            </p>

            <h2 id="age">What the age of your house suggests</h2>
            <ul>
              <li>
                <strong>Before about 1950.</strong> Galvanized steel was common, along with some brass. Older homes in Langhorne, Abington and Newtown
                often have it, with later copper patched in.
              </li>
              <li>
                <strong>1950s and 1960s.</strong> The changeover years. Ranches and split-levels in Southampton, Warminster and Bensalem can have
                either steel or early copper, sometimes both.
              </li>
              <li>
                <strong>1970s to 1990s.</strong> Mostly copper, with some CPVC and polybutylene.
              </li>
              <li>
                <strong>2000 on.</strong> PEX and copper. Age is rarely the issue here.
              </li>
            </ul>
            <p>Levittown is its own case, because some lines run in or under the concrete floor. There, a leak is often solved by rerouting overhead.</p>

            <h2 id="signs">Signs the pipe itself is failing</h2>
            <h3>Pressure that has faded over the years</h3>
            <p>
              Try the bathtub upstairs, then turn on the kitchen sink. If the tub drops to a dribble, the pipe feeding it is likely narrowed. First rule
              out the easy things: a clogged aerator, a half-closed valve or a worn pressure regulator.
            </p>
            <h3>Rusty water first thing in the morning</h3>
            <p>
              Water that runs brown for a few seconds after sitting overnight and then clears is picking up rust from steel pipe. If only the hot side
              does it, suspect the <Link href="/water-heater-repair">water heater</Link> instead.
            </p>
            <h3>Green or white crust at the joints</h3>
            <p>
              That crust is what a tiny leak leaves behind as it dries. One spot can be repaired. Several along the same run mean the metal is thinning.
            </p>
            <h3>The second leak</h3>
            <p>
              One pinhole can be bad luck. Two in a year on the same kind of pipe is a pattern, and the third will not be far off. Our{" "}
              <Link href="/leak-detection">leak detection</Link> page has a meter test for leaks you cannot see.
            </p>

            <h2 id="partial">Part of it, or all of it?</h2>
            <p>
              Water has to pass through every section between the street and the shower, so one bad stretch can choke the whole house. In many older
              homes that stretch is the main line across the basement and the pipe rising to the upstairs bathroom. Replace those two and the pressure
              often comes back, for far less than a full repipe.
            </p>
            <p>A partial job makes sense when the bad pipe is easy to reach and the rest is sound copper. Think about doing all of it when:</p>
            <ul>
              <li>Nearly everything in the house is galvanized steel</li>
              <li>You have polybutylene</li>
              <li>Leaks have shown up in different parts of the house</li>
              <li>Walls are being opened for a renovation anyway</li>
            </ul>
            <p>
              One warning about mixing. Joining copper straight to steel makes the steel corrode faster at that point. The joint needs the right fitting
              between them. Skipping it is one of the most common mistakes we find in old repairs.
            </p>

            <h2 id="job">What the job is actually like</h2>
            <p>
              It is less brutal than most people imagine. New lines run through the basement ceiling and up through closets, chases and the wall behind
              the bathroom. Openings are cut where pipe has to be reached, usually small squares and not whole walls.
            </p>
            <p>
              Water is off while connections are made, and you can often have it back in the evening. The old pipe that is hard to reach is usually left
              in place, empty. New shutoff valves go in at each bathroom, which means the next repair will not shut down the whole house. Expect
              patching and painting afterwards, and ask before work starts who is doing that part.
            </p>
            <figure className="not-prose">
              <PhotoFrame photo={photos.copperValves} aspect="16 / 10" position="50% 45%" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">New copper with separate shutoffs. One bathroom can be turned off without touching the rest.</figcaption>
            </figure>

            <h2 id="material">Copper or PEX?</h2>
            <p>
              Both are good. Copper has a long record, handles heat and sunlight and suits exposed pipe in a basement. PEX bends around corners, which
              means fewer openings in plaster, and it copes better with a freeze. Many repipes use both: copper where you can see it, PEX where it has
              to snake through a wall. The quality of the fittings and the layout matters more than which one you choose.
            </p>

            <h2 id="timing">Good times to do it</h2>
            <p>
              Before new tile. Before you finish a basement ceiling. When you buy the house and have not moved in yet. Any of those will save you from
              cutting into finished work later. If none of them apply and nothing is leaking, it is fine to plan it for next year and keep an eye on
              the joints.
            </p>
            <p>
              Want a second opinion on what you have? Send a few photos of the pipe where it enters the house and along the basement ceiling through our{" "}
              <Link href="/contact#quote">contact page</Link>, or call <a href="tel:+12156663086">215.666.3086</a>. We work in{" "}
              <Link href="/service-areas/southampton">Southampton</Link>, <Link href="/service-areas/langhorne">Langhorne</Link>,{" "}
              <Link href="/service-areas/bensalem">Bensalem</Link> and across the county.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Repiping questions"
        faqs={[
          { q: "How long does galvanized pipe last?", a: "Often somewhere around 40 to 60 years, depending on the water and the pipe. Most of it still in service around here is at or past that age. How it is performing matters more than the number." },
          { q: "Will repiping raise my water pressure?", a: "It restores what the street supplies. If old pipe was the bottleneck, the difference is easy to notice. If the pressure coming into the house is low, new pipe inside will not change that, so it should be measured first." },
          { q: "Can old pipe be cleaned out instead?", a: "Not in a way we would recommend for galvanized steel. The rust is part of the pipe wall by then, and scraping it can open leaks. Replacing the worst runs is the better use of the money." },
        ]}
        cta={{ title: "Not sure if it is one bad pipe or all of them?", text: "Call the shop or send photos of the pipe in your basement. We will tell you what you have and which part of it needs attention first." }}
        services={[
          { label: "Leak Detection", href: "/leak-detection", blurb: "Finding hidden leaks before they spread." },
          { label: "Residential Plumbing", href: "/residential-plumbing", blurb: "Repairs, valves and fixtures at home." },
          { label: "Water Line Replacement", href: "/water-line-replacement", blurb: "The buried line from the street." },
        ]}
      />
    </>
  );
}
