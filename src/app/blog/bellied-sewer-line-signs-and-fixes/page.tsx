import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("bellied-sewer-line-signs-and-fixes");
export const metadata = postMetadata(post);

const toc = [
  { id: "what", label: "What a belly is" },
  { id: "signs", label: "Signs you have one" },
  { id: "why", label: "Why pipes sag" },
  { id: "confirm", label: "How it is confirmed" },
  { id: "no-dig", label: "Can it be fixed without digging?" },
  { id: "dig", label: "How much gets dug up" },
  { id: "live-with", label: "Living with a small one" },
];

/** Side view of a straight pipe and a sagging pipe. */
function BellyDiagram() {
  return (
    <figure className="not-prose">
      <div className="rounded-md border border-line bg-surface p-5 sm:p-7">
        <svg viewBox="0 0 640 250" role="img" aria-labelledby="belly-t belly-d" className="w-full">
          <title id="belly-t">A straight sewer pipe compared with a bellied one</title>
          <desc id="belly-d">The top pipe slopes evenly to the street and drains empty. The lower pipe dips in the middle, and water and solids sit in the low spot.</desc>
          <text x="10" y="22" fontSize="15" fontWeight="700" fill="var(--color-navy)">Right: an even slope, so it empties</text>
          <path d="M20 48 L620 78" stroke="#c3ccd9" strokeWidth="26" strokeLinecap="round" />
          <path d="M20 56 L620 86" stroke="var(--color-brand)" strokeWidth="6" strokeLinecap="round" />
          <text x="10" y="142" fontSize="15" fontWeight="700" fill="var(--color-red)">Bellied: a low spot that never empties</text>
          <path d="M20 168 C170 172 210 228 320 228 C430 228 470 196 620 200" stroke="#c3ccd9" strokeWidth="26" fill="none" strokeLinecap="round" />
          <path d="M212 212 C250 230 285 236 320 236 C365 236 400 228 436 213 C400 217 250 217 212 212 Z" fill="var(--color-brand)" />
          <path d="M290 237 C310 230 338 230 356 236" stroke="#7a5a3a" strokeWidth="7" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-subtle">Water slows down in the dip, and whatever it was carrying settles there.</figcaption>
    </figure>
  );
}

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid items-end gap-10 py-10 sm:py-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Bellied Sewer Line", path: `/blog/${post.slug}` }]} />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <div className="border-l-4 border-red pl-6">
              <p className="font-display text-lg font-extrabold text-navy">In one line</p>
              <p className="mt-2 text-muted">
                Cleaning buys time and lining seals cracks, but a sag is a slope problem. Only resetting the pipe brings the slope back.
              </p>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              You have had the main line cleared in March, again in July, and here you are in December with a gurgling toilet. Nobody is flushing
              anything strange. If that sounds familiar, the pipe itself may have a low spot. Plumbers call it a belly.
            </p>

            <h2 id="what">What a bellied sewer line is</h2>
            <p>
              A sewer lateral works by gravity. It is laid on a slight, steady slope so water moves fast enough to carry solids along with it. When a
              section of pipe settles, it dips below the pipe on either side. Water pools there, solids drop out, and the pile grows until something
              catches on it.
            </p>
            <BellyDiagram />

            <h2 id="signs">Signs you may have one</h2>
            <ul>
              <li>The main line clogs on a rough schedule, every few months, whatever goes down it.</li>
              <li>It clears easily every time, then comes back.</li>
              <li>Drains gurgle after a big flush or when the washer empties.</li>
              <li>The lowest drain in the house is always the first to back up.</li>
              <li>There is a dip in the lawn, driveway or sidewalk along the line to the street.</li>
              <li>Heavy use causes trouble, such as a house full of guests, while a normal day does not.</li>
            </ul>
            <p>
              Roots can cause most of these too. Our guide on <Link href="/blog/why-does-my-drain-keep-clogging">why a drain keeps clogging</Link>{" "}
              compares the usual suspects. If trouble comes mostly with storms, read{" "}
              <Link href="/blog/my-sewer-backs-up-when-it-rains">why a sewer backs up when it rains</Link>.
            </p>

            <h2 id="why">Why pipes sag</h2>
            <p>
              Almost always, the ground under the pipe moved. Soil that was dug out and put back when the house was built keeps settling for years,
              especially if it was not packed down in layers. A slow leak at a joint washes soil away from underneath. Heavy vehicles press down on
              shallow pipe under a driveway. And older pipe laid in short sections has many joints, each one a place where it can drop.
            </p>
            <p>
              In Northeast Philadelphia and Lower Bucks we see laterals that are sixty or seventy years old under yards that have been dug, planted and
              paved over many times. It would be odd if some of them had not moved.
            </p>

            <h2 id="confirm">How a belly is confirmed</h2>
            <p>
              Clearing the line gives the first hint. If the cable or jetter passes through the trouble spot freely and there is no root mass, a sag
              moves up the list. A camera run through the clean pipe then shows it plainly, because the lens goes under standing water and comes back
              out the other side.
            </p>
            <p>
              Two tips if you are paying for a camera inspection. Have the line cleaned first, or all anyone sees is dirty water. And ask for the
              distance and depth of the low spot, not just a video. Those two numbers decide how big the repair is. It is also fair to get a second
              opinion before agreeing to a dig. One of our customers was told their pipe was broken, and it turned out only to need clearing. Their
              review is on our <Link href="/sewer-backup">sewer backup</Link> page.
            </p>

            <h2 id="no-dig">Can it be fixed without digging?</h2>
            <p>This is the question everyone asks, so here is the honest version.</p>
            <div className="not-prose space-y-3">
              {[
                ["Jetting", "Clears what has settled in the dip. The dip stays, so it will need doing again. Reasonable for a small belly.", "Buys time"],
                ["Pipe lining", "A sleeve hardened inside the old pipe. Good for cracks and roots. It follows the shape of the pipe, so a sag is still a sag.", "Does not fix the slope"],
                ["Pipe bursting", "Pulls new pipe through the path of the old one. It may improve a slight dip but cannot be counted on to remove one.", "Sometimes helps"],
                ["Dig and reset", "The low section comes out, the bed is rebuilt and new pipe goes in at the right slope.", "Fixes the cause"],
              ].map(([a, b, c]) => (
                <div key={a} className="grid gap-2 rounded-md border border-line p-5 sm:grid-cols-[8rem_1fr_9rem] sm:items-start sm:gap-5">
                  <p className="font-display font-extrabold text-navy">{a}</p>
                  <p className="text-[0.97rem] text-muted">{b}</p>
                  <p className={`text-sm font-bold sm:text-right ${a === "Dig and reset" ? "text-brand" : "text-subtle"}`}>{c}</p>
                </div>
              ))}
            </div>
            <p>
              Be careful with anyone who promises a no-dig cure for a belly without explaining how the slope will change. We do the last one on that
              list, along with jetting. If lining suits your pipe better, we would rather say so than dig for no reason.
            </p>

            <h2 id="dig">How much of the yard really gets dug</h2>
            <p>
              Usually less than people fear. A belly is often one section, not the whole line. The crew opens the ground over that stretch, supports the
              trench walls where it is deep, removes the sagging pipe and packs a firm stone bed underneath. New pipe is set to slope and joined to the
              good pipe at both ends.
            </p>
            <figure className="not-prose">
              <PhotoFrame photo={photos.sewerDig} aspect="4 / 3" position="50% 40%" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">One section replaced with new pipe, joined to the existing line at each end.</figcaption>
            </figure>
            <p>
              Then it is backfilled in layers and compacted, which is the step that stops it from settling all over again. Lawn, driveway or sidewalk
              goes back on top. Our <Link href="/sewer-line-repair">sewer line repair</Link> page shows the full sequence with photos. If the low spot
              is under a street, permits and traffic come into it, and so does the question of{" "}
              <Link href="/blog/who-is-responsible-for-the-sewer-lateral">whose pipe it is</Link>.
            </p>

            <h2 id="live-with">Can you live with a small belly?</h2>
            <p>
              Often, yes. A shallow dip that causes one slow drain every couple of years may not be worth digging up a finished driveway. Put it on a
              schedule instead. Have the line jetted before it usually clogs, keep grease and wipes out of it, and skip the thinnest trickle settings
              on old toilets, since solids need water to move.
            </p>
            <p>
              It stops being worth it when the visits get closer together, when waste is reaching the basement, or when you are about to pave or
              landscape over the line. Dig before the new driveway, not after.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Bellied pipe questions"
        faqs={[
          { q: "Does a belly get worse over time?", a: "It can. Standing water weighs on the pipe and can leak at the joints, which softens the soil below. Some stay the same for years. A second look a year later tells you which kind you have." },
          { q: "Should I walk away from a house with a bellied sewer line?", a: "Not automatically. Find out how deep and how long the low spot is, get a price for the repair, and use it in the negotiation. A short dip under a lawn is a very different thing from one under a street." },
          { q: "Will homeowners insurance pay for it?", a: "Settling and wear are commonly excluded from standard policies. Some people have a separate service line plan that may help. Read the exclusions for settling before you count on it." },
        ]}
        cta={{ title: "Line clearing every few months?", text: "Tell us how often it clogs and when it last happened. We will clear it, and give you a straight opinion on whether the pipe itself is the problem." }}
        services={[
          { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "Digging, resetting and restoring." },
          { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Keeping a small belly clear." },
          { label: "Plumber in Northeast Philadelphia", href: "/service-areas/philadelphia", blurb: "Older laterals close to the shop." },
        ]}
      />
    </>
  );
}
