import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("toilet-leaking-at-the-base");
export const metadata = postMetadata(post);

const toc = [
  { id: "paper-towel", label: "The paper towel test" },
  { id: "under", label: "What is under a toilet" },
  { id: "causes", label: "Five possible causes" },
  { id: "wait", label: "Why it should not wait" },
  { id: "diy", label: "Should you do it yourself?" },
  { id: "repair", label: "How the repair goes" },
  { id: "floors", label: "When the floor is damaged" },
];

/** Cutaway of a toilet, seal, flange and drain. */
function BaseDiagram() {
  return (
    <figure className="not-prose">
      <div className="rounded-md border border-line bg-surface p-5 sm:p-7">
        <svg viewBox="0 0 640 260" role="img" aria-labelledby="base-t base-d" className="w-full">
          <title id="base-t">Cutaway of the base of a toilet</title>
          <desc id="base-d">The toilet outlet sits on a wax ring. The wax ring sits on a flange that is fixed to the floor and joined to the drain pipe. Bolts hold the toilet down.</desc>
          <rect x="0" y="150" width="640" height="26" fill="#c9b79c" />
          <rect x="0" y="176" width="640" height="84" fill="#eee7db" />
          <path d="M170 148 C170 90 200 40 215 20 L425 20 C440 40 470 90 470 148 Z" fill="#fff" stroke="var(--color-navy)" strokeWidth="4" />
          <path d="M285 30 L285 134 M355 30 L355 134" stroke="var(--color-line-strong)" strokeWidth="4" />
          <rect x="272" y="134" width="96" height="15" rx="6" fill="#d9a441" />
          <rect x="246" y="149" width="148" height="11" fill="var(--color-red)" />
          <rect x="283" y="160" width="74" height="100" fill="var(--color-brand)" opacity="0.85" />
          <path d="M228 120 V156 M412 120 V156" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" />
          <text x="490" y="100" fontSize="15" fontWeight="700" fill="var(--color-navy)">Toilet base</text>
          <path d="M370 141 L482 136" stroke="#8a6414" strokeWidth="1.5" />
          <text x="488" y="140" fontSize="15" fontWeight="700" fill="#8a6414">Wax ring</text>
          <path d="M394 156 L482 200" stroke="var(--color-red)" strokeWidth="1.5" />
          <text x="488" y="206" fontSize="15" fontWeight="700" fill="var(--color-red)">Flange</text>
          <text x="488" y="240" fontSize="15" fontWeight="700" fill="var(--color-brand)">Drain pipe</text>
          <path d="M357 236 L482 236" stroke="var(--color-brand)" strokeWidth="1.5" />
          <text x="60" y="112" fontSize="15" fontWeight="700" fill="var(--color-ink)">Closet bolts</text>
          <path d="M158 114 L222 126" stroke="var(--color-ink)" strokeWidth="1.5" />
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-subtle">The wax ring is squeezed between the toilet and the flange. If either one moves, the seal goes.</figcaption>
    </figure>
  );
}

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Toilet Leaking at Base", path: `/blog/${post.slug}` }]} />
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-16">
              <div>
                <h1 className="text-display font-black wide text-navy">{post.title}</h1>
                <div className="mt-6">
                  <PostMeta post={post} />
                </div>
              </div>
              <ul className="divide-y divide-line border-y border-line lg:mt-2">
                {[
                  ["Wet only after a flush", "Wax ring or flange"],
                  ["Wet all the time", "Supply line or tank"],
                  ["Beads of water on the tank", "Condensation"],
                ].map(([a, b]) => (
                  <li key={a} className="flex items-baseline justify-between gap-6 py-3.5">
                    <span className="text-muted">{a}</span>
                    <span className="text-right font-display font-bold text-navy">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Water around the bottom of a toilet always looks like the same problem, but it can come from five different places. Two of them are cheap
              and simple. One of them has been quietly soaking your floor. It takes a roll of paper towels and about half an hour to work out which.
            </p>

            <h2 id="paper-towel">The paper towel test</h2>
            <ol>
              <li>Dry everything: the floor, the outside of the bowl, the tank, the supply line and the valve on the wall.</li>
              <li>Lay dry paper towels around the base, and put one under the shutoff valve and one under the tank.</li>
              <li>Wait fifteen minutes without flushing. Check which towel is wet.</li>
              <li>If they are all dry, flush twice and check again right away.</li>
            </ol>
            <p>
              Wet before you flush means clean water from the supply line, the valve or the tank. Wet only after a flush means water is escaping as it
              leaves the toilet, and that points to the seal underneath. One more clue: put a few drops of food coloring in the bowl before you flush.
              Colored water on the floor settles it.
            </p>

            <h2 id="under">What is under a toilet</h2>
            <p>
              A toilet is not glued down. It sits on a ring of wax that seals it to a flange, a flat collar fixed to the floor and joined to the drain
              pipe. Two bolts hold it all tight.
            </p>
            <BaseDiagram />

            <h2 id="causes">Five possible causes</h2>
            <h3>1. The wax ring has failed</h3>
            <p>
              Wax does not wear out quickly. It fails because the toilet moved. Every wobble squashes the ring a little and it does not spring back. An
              old ring can also dry out and crack. The fix is a new ring, and also stopping whatever let the toilet move.
            </p>
            <h3>2. The flange is broken or too low</h3>
            <p>
              Cast iron flanges rust and plastic ones crack where the bolts pull on them. After new tile, the flange can end up below the finished
              floor, so the wax never seals properly. If a toilet has been reset more than once and still leaks, this is usually why.
            </p>
            <h3>3. Loose closet bolts</h3>
            <p>
              Try to rock the toilet gently. If it moves, the bolts may be loose. You can snug them a little at a time, side to side. Do not lean on the
              wrench. Porcelain cracks without warning, and then you need a new toilet.
            </p>
            <h3>4. A leak from above</h3>
            <p>
              Water from the supply line, the shutoff valve or the bolts between tank and bowl runs down the porcelain and collects at the base. This is
              the lucky one. The parts are small and easy to reach.
            </p>
            <h3>5. Condensation</h3>
            <p>
              In a humid summer, cold water in the tank makes it sweat just like a glass of iced tea. If the whole tank is beaded with water, that is
              your puddle. If it sweats all year, the toilet may be running constantly and refilling with cold water, so check the flapper.
            </p>

            <h2 id="wait">Why it should not wait</h2>
            <p>
              Water from a failed seal has been through the bowl, so it is not clean. Most of it does not show, because it goes down around the pipe and
              into the subfloor. By the time the vinyl feels soft or a brown ring shows on the ceiling below, it has been leaking for weeks or months.
            </p>
            <p>
              A wax ring is one of the least expensive parts in plumbing. A rotted subfloor is not. If you cannot fix it today, turn off the valve behind
              the toilet, flush once to empty it and use another bathroom.
            </p>
            <p>
              Please do not seal the gap with caulk to stop the water. It will not stop. It will only stop showing. A bead of caulk around the base is
              fine on a toilet that does not leak, and many plumbers leave a small gap at the back so that a future leak can be seen.
            </p>

            <h2 id="diy">Should you do it yourself?</h2>
            <p>
              Tightening a supply line or snugging a bolt, yes. Replacing a wax ring is possible for a handy person with a helper, since a toilet can
              weigh close to a hundred pounds and has to come straight down on the wax the first time. Call someone if:
            </p>
            <ul>
              <li>The floor feels soft or looks stained</li>
              <li>The flange is rusted, cracked or below the tile</li>
              <li>The shutoff valve will not close all the way</li>
              <li>It is the only toilet in the house</li>
              <li>You have replaced the ring once and it leaks again</li>
            </ul>

            <h2 id="repair">How the repair goes</h2>
            <p>
              The water is shut off, the tank and bowl are emptied, and the toilet is lifted off. The old wax is scraped away so the flange can be
              inspected. That inspection is the important part. A good flange gets a new ring and new bolts. A cracked or low one is repaired or raised
              first.
            </p>
            <p>
              Then the toilet goes back down, is leveled and shimmed if the floor is uneven, and is flushed several times while everyone watches the
              base. If the toilet is old, clogs often or has a crack, this is the sensible moment to replace it, because the labor is nearly the same.
            </p>
            <figure className="not-prose">
              <PhotoFrame photo={photos.toilet} aspect="4 / 3" position="50% 45%" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">Last step on a new toilet: wiped down, level and dry at the base.</figcaption>
            </figure>

            <h2 id="floors">When the floor is already damaged</h2>
            <p>
              If the wood around the drain is soft, a new seal has nothing solid to sit on. The damaged section of subfloor has to be cut out and
              replaced before the toilet goes back. In two-story homes, look at the ceiling below as well. Colonials in Southampton and Richboro often
              have a bathroom right over the kitchen, and the stain on the kitchen ceiling is how the leak gets noticed.
            </p>
            <p>
              On a concrete slab, as in much of Levittown, water has no ceiling to stain. It spreads under the flooring instead. A musty smell or a tile
              that has come loose near the toilet is the thing to watch for.
            </p>
            <p>
              For repairs, new toilets and stubborn leaks, see <Link href="/toilet-repair">toilet repair and installation</Link>. If you have a ceiling
              stain and are not sure where it starts, <Link href="/leak-detection">leak detection</Link> is the better place to begin. And if the bowl
              also gurgles, read <Link href="/blog/why-is-my-toilet-bubbling">why a toilet bubbles</Link>, because a blocked line can push water out
              past a seal that was fine last week.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Leaking toilet questions"
        faqs={[
          { q: "How long should a wax ring last?", a: "Often as long as the toilet stays put, which can be 20 years or more. When one fails early, look for a rocking toilet, a low flange or an uneven floor." },
          { q: "Are waxless seals better?", a: "They can be. Rubber seals are cleaner to handle and forgive a small mistake when the toilet is set. They still need a sound flange, and they will not cure a toilet that rocks." },
          { q: "Can I use the toilet while I wait for the repair?", a: "If it leaks only when flushed, each flush puts more dirty water under the floor. Shut it off if you have another bathroom. If you do not, keep use to a minimum and call soon." },
        ]}
        cta={{ title: "Puddle at the bottom of the toilet?", text: "Call the shop or send a photo. We will find out where the water is coming from and fix the cause, not just the ring." }}
        services={[
          { label: "Toilet Repair and Installation", href: "/toilet-repair", blurb: "Seals, flanges and new toilets." },
          { label: "Leak Detection", href: "/leak-detection", blurb: "Ceiling stains and hidden leaks." },
          { label: "Plumber in Warminster", href: "/service-areas/warminster", blurb: "Warminster and Ivyland homes." },
        ]}
      />
    </>
  );
}
