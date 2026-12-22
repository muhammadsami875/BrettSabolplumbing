import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("is-hydro-jetting-safe-for-old-pipes");
export const metadata = postMetadata(post);

const pipes = [
  { p: "PVC", when: "1970s on", v: "Safe", d: "Smooth and strong. Grease and soap wash off it easily.", c: "bg-brand" },
  { p: "Cast iron", when: "Up to the 1970s", v: "Usually safe", d: "Fine while the wall is solid. Badly rusted pipe with holes needs repair, not pressure.", c: "bg-navy-700" },
  { p: "Clay", when: "Up to the 1960s or so", v: "Usually safe", d: "The pipe itself is hard. The joints are the weak point, and roots love them.", c: "bg-navy-700" },
  { p: "Orangeburg", when: "1940s to early 1970s", v: "Avoid", d: "Tar and wood fiber pressed into a pipe. It softens and goes out of round with age.", c: "bg-red" },
];

const toc = [
  { id: "materials", label: "Pipe by pipe" },
  { id: "how", label: "What the water does" },
  { id: "not", label: "When not to jet" },
  { id: "recurring", label: "Why it suits recurring clogs" },
  { id: "ask", label: "Six questions to ask" },
  { id: "local", label: "Old lines around here" },
  { id: "after", label: "After the line is clean" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <div className="mx-auto max-w-4xl text-center [&_nav_ol]:justify-center">
              <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Hydro Jetting Old Pipes", path: `/blog/${post.slug}` }]} />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <p className="text-lead mx-auto mt-5 max-w-2xl text-muted">{post.excerpt}</p>
              <div className="mt-6 [&>div]:justify-center">
                <PostMeta post={post} />
              </div>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Yes, for most old pipe that is still sound. No, for pipe that is already broken, badly rusted or made of the wrong stuff. So the real
              question is not how old your sewer line is. It is what the line is made of and what shape it is in.
            </p>
            <p>
              It is a fair thing to worry about. Hydro jetting sends water down the pipe at high pressure, and if your house was built in 1955 the
              thought of that may make you wince. Here is how to tell which side of the line you are on.
            </p>

            <h2 id="materials">Pipe by pipe</h2>
            <div className="not-prose grid gap-4 sm:grid-cols-2">
              {pipes.map((x) => (
                <div key={x.p} className="overflow-hidden rounded-md border border-line">
                  <div className={`flex items-center justify-between gap-3 px-5 py-3 text-white ${x.c}`}>
                    <span className="font-display text-lg font-extrabold">{x.p}</span>
                    <span className="text-sm font-bold">{x.v}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold text-subtle">Common: {x.when}</p>
                    <p className="mt-1.5 text-[0.97rem] text-muted">{x.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p>
              Do not go by the pipe in your basement alone. Plenty of homes have cast iron inside, clay in the yard and a few feet of PVC where somebody
              made a repair. The plumber should plan for the weakest piece in the run.
            </p>

            <h2 id="how">What the water actually does</h2>
            <p>
              A jetter hose has a nozzle with small openings facing forward and back. The forward streams break into the clog. The rear streams push the
              nozzle along and wash the pipe wall behind it, carrying grease, scale and root pieces toward the street.
            </p>
            <p>
              Compare that with a cable, or snake. A snake is a steel cutter turning inside the pipe. It is very good at opening a hole so water can
              move again, and it leaves most of the buildup stuck to the walls. A steel blade can also catch on a cracked pipe. Neither tool is gentle
              in careless hands. Pressure is adjustable, and a good operator turns it down for older pipe.
            </p>

            <h2 id="not">When not to jet</h2>
            <ul>
              <li>
                <strong>The pipe has collapsed or separated.</strong> Water sprayed through a gap washes out the soil that holds the pipe up.
              </li>
              <li>
                <strong>It is Orangeburg.</strong> Common in some houses built just after World War II. If you have it, plan to replace it.
              </li>
              <li>
                <strong>Cast iron with holes in the bottom.</strong> The channel at the bottom of the pipe rusts out first. Pressure will find it.
              </li>
              <li>
                <strong>The cable brings back soil or stones.</strong> Dirt should not be in a sewer. It means the pipe is open to the ground somewhere.
              </li>
              <li>
                <strong>Nobody can find a proper way in.</strong> Jetting should be done through a cleanout, not through a toilet.
              </li>
            </ul>
            <p>
              In those cases the money belongs in a repair. See <Link href="/sewer-line-repair">sewer line repair</Link>.
            </p>

            <h2 id="recurring">Why it suits clogs that keep coming back</h2>
            <p>
              Say your kitchen line slows down every four months. A cable opens it each time and leaves a coat of grease on the pipe. New grease sticks
              to old grease, so you start the next round halfway to blocked. Washing the wall back to bare pipe is what resets the clock.
            </p>
            <p>
              Roots work the same way. Jetting flushes out the hair-like growth that a cable tends to slide past. It does not seal the crack where they
              came in, so expect them to return in time. In a line you are not ready to replace, a cleaning every year or two, booked before the usual
              trouble, is a sensible way to live with it. Our guide to <Link href="/blog/why-does-my-drain-keep-clogging">repeat clogs</Link> covers
              the other causes.
            </p>
            <figure className="not-prose">
              <PhotoFrame photo={photos.crewCleanouts} aspect="4 / 3" position="50% 70%" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">
                Two cleanout risers going onto a new line, one facing each way. A cleanout is the right door for a jetter.
              </figcaption>
            </figure>

            <h2 id="ask">Six questions to ask before anyone jets your line</h2>
            <ol>
              <li>What is my pipe made of, and how do you know?</li>
              <li>Where will you go in?</li>
              <li>Will you open the line first, so the water has somewhere to go?</li>
              <li>What would make you stop?</li>
              <li>Will you run plenty of water afterwards to prove it is clear?</li>
              <li>If you find damage, what happens next and who does that work?</li>
            </ol>
            <p>
              A plumber who has done this before will answer all six without blinking. Hesitation on the fourth one is worth noticing.
            </p>

            <h2 id="local">Old lines around here</h2>
            <p>
              Bucks County has everything. Doylestown and Newtown have houses well over a century old, with laterals that have been replaced in bits.
              Lower Bucks has whole neighborhoods from the 1950s, where clay and cast iron are common and the trees are now enormous. Huntingdon Valley
              adds long runs across big wooded lots, which gives roots more pipe to find.
            </p>
            <p>
              In Northeast Philadelphia the line is shorter, but there is often a house trap in the basement floor. That has to be handled on its own,
              since a jetter does not always turn through it well. Our{" "}
              <Link href="/blog/northeast-philadelphia-rowhome-plumbing">rowhome plumbing guide</Link> shows where to find yours.
            </p>

            <h2 id="after">After the line is clean</h2>
            <p>
              A freshly cleaned pipe is the best moment to learn something about it. Ask what came out. Grease, wipes, roots and dirt each tell a
              different story. If there is any doubt about the condition, this is also the time for a camera inspection, because the lens can finally
              see the walls.
            </p>
            <p>
              Then protect the work. Wipe pans before washing them, keep wipes out of the toilet, and put the date on your calendar. If the same line
              slows down again in weeks instead of years, the pipe has a problem that cleaning cannot solve, such as a{" "}
              <Link href="/blog/bellied-sewer-line-signs-and-fixes">belly in the line</Link>. For the service itself, see{" "}
              <Link href="/jet-drain-cleaning">jet drain cleaning</Link>.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Hydro jetting questions"
        faqs={[
          { q: "Can hydro jetting damage PVC?", a: "Sound PVC handles normal jetting well. Trouble comes from badly glued joints or from holding a powerful nozzle in one spot too long, which is down to the operator more than the pipe." },
          { q: "How do I know if I have Orangeburg pipe?", a: "You usually find out when it is dug up or seen on camera, since it is all outdoors. It looks like a black, layered tube that has gone oval. A house built between the late 1940s and early 1970s with its original sewer line is a candidate." },
          { q: "Does jetting use chemicals?", a: "No. It is water only. That is one reason it suits older pipe better than liquid drain openers, which can be hard on metal." },
        ]}
        cta={{ title: "Older line, same clog again?", text: "Tell us the age of the house and how often it backs up. We will say whether jetting suits your pipe, and we will tell you if it does not." }}
        services={[
          { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "High-pressure cleaning for grease and roots." },
          { label: "Clogged Drain Cleaning", href: "/drain-cleaning", blurb: "When a cable is all you need." },
          { label: "Plumber in Bucks County", href: "/service-areas/bucks-county", blurb: "Towns and older neighborhoods we cover." },
        ]}
      />
    </>
  );
}
