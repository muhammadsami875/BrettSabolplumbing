import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("northeast-philadelphia-rowhome-plumbing");
export const metadata = postMetadata(post);

const parts = [
  { id: "trap", label: "The house trap" },
  { id: "stack", label: "The cast iron stack" },
  { id: "supply", label: "Supply pipe and pressure" },
  { id: "street", label: "The pipes under the street" },
  { id: "shared", label: "Shared walls and neighbors" },
];
const toc = [...parts, { id: "winter", label: "Winter trouble spots" }, { id: "buying", label: "Buying or renovating" }, { id: "yearly", label: "A yearly walk-through" }];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-surface">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Northeast Rowhome Plumbing", path: `/blog/${post.slug}` }]} />
            <h1 className="text-display mt-6 max-w-5xl font-black wide text-navy">{post.title}</h1>
            <div className="mt-6">
              <PostMeta post={post} />
            </div>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {parts.map((p, i) => (
                <li key={p.id} className="bg-white">
                  <a href={`#${p.id}`} className="block h-full p-5 hover:bg-brand-50">
                    <span aria-hidden className="tabular font-display text-2xl font-black text-brand">{i + 1}</span>
                    <span className="mt-2 block font-display font-bold leading-snug text-navy">{p.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Walk down a block in Mayfair, Tacony, Oxford Circle or Rhawnhurst and the houses look like siblings. Behind the walls they are siblings
              too. Homes on a block were often built together, with the same pipe in the same places, so they tend to have the same plumbing problems
              at around the same age.
            </p>
            <p>
              That is useful. If you own a rowhome or twin in the Northeast, you can predict a good part of what will need attention. Our shop is just
              over the city line in Feasterville, and these are the five things we would look at first.
            </p>

            <h2 id="trap">1. The house trap in the basement floor</h2>
            <p>
              Many older Philadelphia homes have a house trap, a U-shaped bend in the main drain just before it leaves through the front wall. You can
              usually spot it by one or two round caps in the basement floor near the street side, along with a vent pipe that comes out near the front
              of the house.
            </p>
            <p>
              The trap was put there to keep sewer gas out. It is also the first place grease, wipes and paper collect. When a rowhome backs up into the
              basement, the clog is very often right there. Two habits help. Keep those caps clear, never under a finished floor or a freezer. And do
              not open one during a backup, because the whole pipe above it may be full.
            </p>

            <h2 id="stack">2. The cast iron stack</h2>
            <p>
              One vertical pipe usually carries everything from the upstairs bathroom and the kitchen down to the basement. In homes from the 1940s and
              1950s it is cast iron, and it rusts from the inside. By the time you see it, the metal has been thinning for years.
            </p>
            <p>Look at the part you can see in the basement. These are early signs:</p>
            <ul>
              <li>Rust streaks or bubbles in the paint along the pipe</li>
              <li>A crusty line running up one side, which can be a long crack</li>
              <li>A sewer smell near the pipe that comes and goes</li>
              <li>Stains on the kitchen ceiling, below the bathroom</li>
            </ul>
            <p>
              A failing section can be cut out and replaced with new pipe, joined to the sound cast iron above and below. It does not have to mean
              opening every wall.
            </p>

            <h2 id="supply">3. Supply pipe and weak water pressure</h2>
            <p>
              If your upstairs shower fades when someone runs the kitchen sink, old galvanized steel pipe is the first suspect. It rusts inward until
              the opening is a fraction of its original size. Homes that were partly updated often have new copper in the basement and the old steel
              still hiding in the wall up to the bathroom.
            </p>
            <p>
              Our guide on <Link href="/blog/does-my-older-house-need-repiping">whether an older house needs repiping</Link> shows how to tell what you
              have with a magnet. In a rowhome the good news is distance. The bathroom usually sits right above the kitchen, so the runs are short and
              replacing them is a smaller job than in a wide single home.
            </p>

            <figure className="not-prose">
              <PhotoFrame photo={photos.copperValves} aspect="16 / 10" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">
                Copper supply lines and new shutoff valves behind an access panel. A panel here saves cutting the wall again next time.
              </figcaption>
            </figure>

            <h2 id="street">4. The pipes under the street are yours too</h2>
            <p>
              This surprises almost everyone. In Philadelphia the property owner is responsible for the water service line and the sewer line all the
              way to the city main, including the part{" "}
              <a href="https://www.phila.gov/2024-10-03-got-a-plumbing-defect-notice-heres-what-to-do/" target="_blank" rel="noopener noreferrer">
                under the sidewalk and the roadway
              </a>
              . If one leaks, the Water Department can send a Notice of Defect asking you to repair it.
            </p>
            <p>
              Do not ignore that notice, and do not panic either. The city offers a{" "}
              <a href="https://water.phila.gov/help" target="_blank" rel="noopener noreferrer">
                zero-interest loan
              </a>{" "}
              for owners who qualify, paid back over 60 months on the water bill. Our guide to{" "}
              <Link href="/blog/who-is-responsible-for-the-sewer-lateral">who is responsible for the sewer line</Link> explains it step by step.
            </p>

            <h2 id="shared">5. Shared walls, and water that travels</h2>
            <p>
              In a rowhome, the stain on your wall may start next door. Water follows the joists and the party wall, and it can come out several feet
              from the leak. Before anyone opens your plaster, it makes sense to ask the neighbor on that side whether they have a slow drain, a running
              toilet or a damp patch of their own.
            </p>
            <p>
              Do it early and do it kindly. Take a photo with the date on it. If the leak is on their side, their plumber has to stop it before any
              repair on yours will hold. If it is on your side, fixing it fast keeps it from becoming two ceilings. Our{" "}
              <Link href="/leak-detection">leak detection</Link> page has a water meter test that tells you in an hour whether the leak is yours.
            </p>

            <h2 id="winter">Winter trouble spots in a rowhome</h2>
            <p>
              Middle-of-the-row houses hold heat well, but they have two weak points. The first is the garage at the back or under the house, where
              pipes often run along the ceiling toward the kitchen. The second is the kitchen sink on the rear wall. On nights in the teens, keep the
              garage door shut and open the cabinet doors under the sink.
            </p>
            <p>
              End-of-row homes and twins have a third exposed wall, so check that side too. Our{" "}
              <Link href="/blog/how-to-prevent-frozen-pipes">frozen pipe guide</Link> has the full checklist.
            </p>

            <h2 id="buying">Buying or renovating a Northeast home</h2>
            <p>A fresh kitchen tells you nothing about the pipe behind it. Before you buy, or before you tile, find out:</p>
            <ul>
              <li>What the supply pipe is made of, in the basement and going up the wall</li>
              <li>Whether the main shutoff turns and actually stops the water</li>
              <li>How old the water heater is, from the label</li>
              <li>Where the house trap is and whether you can reach it</li>
              <li>What the water service line is made of. The city has a map of service line materials you can check by address.</li>
            </ul>
            <p>
              If a wall is coming down for a new bathroom anyway, that is the cheapest day you will ever have to replace old pipe inside it.
            </p>

            <h2 id="yearly">A ten-minute walk-through, once a year</h2>
            <ol>
              <li>Turn the main shutoff closed and open again.</li>
              <li>Look over the cast iron in the basement with a flashlight.</li>
              <li>Pour a bucket of water into the floor drain so its trap does not dry out and let sewer gas in.</li>
              <li>Run every faucet hot and cold and note anything weaker than last year.</li>
              <li>Check around the toilet base and under each sink for damp.</li>
            </ol>
            <p>
              Anything that looks different from last year is worth a call while it is still small. We work across{" "}
              <Link href="/service-areas/philadelphia">Northeast Philadelphia</Link>, including Somerton, Bustleton, Fox Chase, Torresdale,
              Holmesburg, Mayfair, Tacony and Oxford Circle.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Rowhome and twin questions"
        faqs={[
          { q: "Should I remove the house trap?", a: "Not without checking first. Some owners replace it with a straight section and a cleanout when it clogs often, but the plumbing code and the way your house is vented both matter. Ask a plumber who knows city rules before anything is cut." },
          { q: "Do rowhomes share one sewer line?", a: "Most have their own line to the street, but some older homes share part of a drain with a neighbor. If your drains slow down when they do laundry, mention it when you call." },
          { q: "How do you get a new water heater into a tight basement?", a: "Usually the same way the old one came out, by the basement stairs or the garage door. Measure the narrowest point before ordering. If space is very tight, a wall-hung [tankless unit](/tankless-water-heaters) is another option." },
        ]}
        cta={{ title: "Need a plumber in Northeast Philadelphia?", text: "We are just over the line in Feasterville. Call for anything urgent, or send a request and tell us the neighborhood and the age of the house." }}
        services={[
          { label: "Plumber in Northeast Philadelphia", href: "/service-areas/philadelphia", blurb: "Somerton to Mayfair and the wider city." },
          { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "Main line and house trap backups." },
          { label: "Leak Detection", href: "/leak-detection", blurb: "Finding the source before opening walls." },
        ]}
      />
    </>
  );
}
