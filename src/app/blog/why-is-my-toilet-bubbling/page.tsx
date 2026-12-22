import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("why-is-my-toilet-bubbling");
export const metadata = postMetadata(post);

const toc = [
  { id: "why-air", label: "Where the bubbles come from" },
  { id: "test", label: "The five-minute test" },
  { id: "causes", label: "Four causes" },
  { id: "when", label: "What sets it off is a clue" },
  { id: "do-now", label: "What to do, and not do" },
  { id: "septic", label: "If you have a septic system" },
  { id: "fix", label: "How it gets fixed" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-brand-100 bg-brand-50">
          <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Toilet Bubbling", path: `/blog/${post.slug}` }]} />
              <h1 className="text-hero mt-6 font-black leading-[0.98] wide text-navy">{post.title}</h1>
              <p className="text-lead mt-6 max-w-2xl text-muted">
                Short version: air is trapped in the drain and your toilet is the easiest way out. Usually that means something is partly blocked,
                and it is worth finding out what before it is fully blocked.
              </p>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <PhotoFrame photo={photos.toilet} aspect="4 / 4.6" priority sizes="(min-width: 1024px) 340px, 92vw" className="mx-auto w-full max-w-[21rem] lg:mr-0" />
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <h2 id="why-air">Where the bubbles come from</h2>
            <p>
              When water runs down a drain, it pushes air ahead of it and pulls air in behind it. Your plumbing has a vent pipe through the roof so that
              air can move freely. If the drain or the vent is partly blocked, the air has to find another route, and a toilet bowl is a big open
              pool of water with a wide pipe under it. Up come the bubbles.
            </p>
            <p>
              One small burp after a heavy flush is nothing. Bubbling that happens again and again, or that starts when you use a different fixture,
              is the house telling you something.
            </p>

            <h2 id="test">The five-minute test</h2>
            <p>Do these in order and watch the toilet that bubbles each time. Stop if water rises anywhere it should not.</p>
            <ol>
              <li>Flush the toilet that bubbles. Note whether the water drops slowly or rises first.</li>
              <li>Run the sink in the same bathroom for one minute.</li>
              <li>Run the tub or shower for one minute.</li>
              <li>Go to a different bathroom or the kitchen and run water there.</li>
              <li>Look at the lowest drain in the house, usually the basement floor drain. Is it wet, or is there water standing in it?</li>
            </ol>
            <div className="not-prose space-y-3">
              {[
                ["Only step 1 causes trouble", "The clog is probably in the toilet itself or just past it."],
                ["Steps 2 and 3 make it bubble", "The bathroom drain they share is partly blocked, or that vent is."],
                ["Step 4 makes it bubble too", "The main line is the likely problem. Go easy on the water."],
                ["Step 5 shows water", "The main line is backing up now. Stop using water and call."],
              ].map(([a, b], i) => (
                <div key={a} className={`flex flex-col gap-1 rounded-md border-l-4 p-5 sm:flex-row sm:items-center sm:gap-6 ${i === 3 ? "border-red bg-red-50" : "border-brand bg-surface"}`}>
                  <p className="font-display font-extrabold text-navy sm:w-60 sm:shrink-0">{a}</p>
                  <p className="text-ink">{b}</p>
                </div>
              ))}
            </div>

            <h2 id="causes">The four usual causes</h2>
            <h3>1. A partial clog close to the toilet</h3>
            <p>
              Too much paper, a wipe, or a toy that a toddler was curious about. The toilet drains slowly and bubbles on its own. A proper flange plunger
              often clears it. Give it a slow push to seat it, then several firm pulls. If two rounds do nothing, stop there.
            </p>
            <h3>2. A blockage starting in the main line</h3>
            <p>
              This is the one that matters most. Every drain in the house joins one pipe to the street. When roots or grease narrow it, water from the
              washer or shower fills what space is left, and the air gets pushed back up through the toilet. In older neighborhoods around Southampton,
              Warminster and Huntingdon Valley, roots in the lateral are a regular cause.
            </p>
            <h3>3. A blocked roof vent</h3>
            <p>
              Leaves, a bird nest or frost can close the vent. Then drains pull air through the nearest trap, and you hear gurgling from sinks as well
              as the toilet. Sometimes there is a sewer smell, because the water that seals the trap has been sucked out. We would rather you did not
              climb on a wet or icy roof to check. That is a job for someone with the right ladder.
            </p>
            <h3>4. A drain that was never vented properly</h3>
            <p>
              If the bubbling started right after a bathroom was added or a basement was finished, the new drain may have no vent or too little slope.
              No amount of plunging will help. The pipe has to be corrected.
            </p>

            <h2 id="when">What sets it off is a clue</h2>
            <div className="not-prose overflow-x-auto rounded-md border border-line">
              <table className="w-full min-w-[32rem] text-left text-[0.98rem]">
                <caption className="sr-only">When the toilet bubbles and the likely cause</caption>
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-bold">It bubbles when</th>
                    <th scope="col" className="px-5 py-3 font-bold">Look at</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ["The washer drains", "The main line. A washer sends a lot of water at once."],
                    ["You shower", "The shared bathroom drain or its vent"],
                    ["It rains hard", "Water getting into the sewer line"],
                    ["A neighbor in the building runs water", "A shared stack, in condos and some rowhomes"],
                    ["It is well below freezing", "Frost closing the roof vent"],
                  ].map(([a, b]) => (
                    <tr key={a} className="align-top">
                      <th scope="row" className="px-5 py-3.5 font-semibold text-navy">{a}</th>
                      <td className="px-5 py-3.5 text-muted">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              If rain is your trigger, we wrote a separate guide on{" "}
              <Link href="/blog/my-sewer-backs-up-when-it-rains">why a sewer backs up when it rains</Link>.
            </p>

            <h2 id="do-now">What to do now, and what to avoid</h2>
            <ul>
              <li>Space out your water use. Do not run the washer and a shower at the same time.</li>
              <li>Move anything valuable away from the basement floor drain.</li>
              <li>Skip the liquid drain opener. It cannot reach a main line clog, and it leaves a hazard for the person who opens the pipe.</li>
              <li>Do not keep flushing to see if it has cleared. Each flush adds more than a gallon to a pipe that may be full.</li>
              <li>Write down which fixture sets it off. It is the first thing we will ask.</li>
            </ul>

            <h2 id="septic">If you have a septic system</h2>
            <p>
              Some homes in the northern part of Bucks County are not on a public sewer. There, bubbling can mean the tank is full or the drain field is
              soaked. If your tank has not been pumped in several years, start with a septic company. If the tank is fine and it still bubbles, the
              pipe between the house and the tank is next, and that is ours.
            </p>

            <h2 id="fix">How it gets fixed</h2>
            <p>
              A clog near the toilet is cleared with a hand auger, sometimes by lifting the toilet to get at it from below. A main line is opened from a
              cleanout with a cable or a jetter, then tested with a lot of water, because a half-cleared line will bubble again within weeks.
            </p>
            <p>
              Calling at the bubbling stage is a planned visit. Calling at the next stage usually involves a mop. See <Link href="/toilet-repair">toilet repair</Link>,{" "}
              <Link href="/drain-cleaning">clogged drain cleaning</Link> or, if water is already coming up,{" "}
              <Link href="/sewer-backup">sewer backups</Link>. You can reach the shop at <a href="tel:+12156663086">215.666.3086</a>.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Bubbling toilet questions"
        faqs={[
          { q: "Is a bubbling toilet an emergency?", a: "Not by itself. Treat it as urgent if more than one drain is affected, and as an emergency if water or sewage is coming up in the tub or basement floor drain." },
          { q: "Can a bubbling toilet fix itself?", a: "Occasionally, when a bit of paper breaks down and washes away. If it bubbles again within a few days, something is still in there." },
          { q: "Why does my toilet bubble when my upstairs neighbor flushes?", a: "You probably share a drain stack, and it is partly blocked below you. Tell your building manager. In a shared building the stack is usually the owner's or association's job, not yours." },
        ]}
        cta={{ title: "Toilet talking back?", text: "Tell us what sets it off and whether any other drains are slow. We will find the blockage before it finds your basement floor." }}
        services={[
          { label: "Toilet Repair and Installation", href: "/toilet-repair", blurb: "Clogs, leaks, running toilets and new installs." },
          { label: "Clogged Drain Cleaning", href: "/drain-cleaning", blurb: "Bathroom, kitchen and main line clogs." },
          { label: "Plumber in Southampton", href: "/service-areas/southampton", blurb: "One township over from the shop." },
        ]}
      />
    </>
  );
}
