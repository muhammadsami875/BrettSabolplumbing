import Link from "next/link";
import { Square, Snowflake } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostAside, PostMeta, PostRelated, PostSchema, postMetadata } from "@/components/blog/PostParts";

const post = getPost("how-to-prevent-frozen-pipes");
export const metadata = postMetadata(post);

const toc = [
  { id: "where", label: "Where pipes freeze" },
  { id: "before", label: "Before the first freeze" },
  { id: "cold-snap", label: "During a cold snap" },
  { id: "away", label: "If you are going away" },
  { id: "frozen", label: "If a pipe freezes" },
  { id: "permanent", label: "Pipes that freeze every year" },
  { id: "burst", label: "If a pipe bursts" },
];

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="not-prose space-y-2.5">
      {items.map((x) => (
        <li key={x} className="flex gap-3 rounded-sm border border-line bg-white px-4 py-3">
          <Square aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={2} />
          <span className="text-ink">{x}</span>
        </li>
      ))}
    </ul>
  );
}

const faqs: Faq[] = [
  {
    q: "At what temperature do pipes freeze?",
    a: "Water freezes at 32 degrees, but pipes inside a house usually need a sustained stretch well below that outside, often in the teens or lower, especially with wind. Pipes in unheated spaces or on outside walls go first.",
  },
  {
    q: "Should I let my faucets drip?",
    a: "On the coldest nights, a slow drip from a faucet fed by an at-risk pipe helps. Moving water is harder to freeze, and an open faucet relieves the pressure that actually bursts pipes.",
  },
  {
    q: "Is PEX safe from freezing?",
    a: "PEX can stretch a little when water freezes, so it is less likely to split than copper. It can still freeze and block, and the fittings can still crack. Treat it the same way.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs
                items={[
                  { name: "Plumbing Guides", path: "/blog" },
                  { name: "Preventing Frozen Pipes", path: `/blog/${post.slug}` },
                ]}
              />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <div className="on-navy self-end rounded-md bg-navy p-6 text-on-navy">
              <Snowflake aria-hidden className="size-7 text-sky" strokeWidth={1.7} />
              <p className="mt-3 font-display text-lg font-extrabold text-white">Tonight in the teens?</p>
              <ul className="mt-3 space-y-1.5 text-[0.95rem]">
                <li>Open cabinet doors on outside walls</li>
                <li>Let at-risk faucets drip</li>
                <li>Keep the heat at 55 degrees or higher</li>
                <li>Disconnect garden hoses</li>
              </ul>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              A frozen pipe is an inconvenience. A burst pipe is a flood. Southeastern Pennsylvania winters swing between mild weeks and bitter cold
              snaps, and it is the sudden drops that catch houses off guard. Most frozen pipes are preventable with a little preparation, and most of
              it costs nothing.
            </p>

            <h2 id="where">Where pipes freeze in a typical house</h2>
            <p>Pipes rarely freeze in the middle of a heated room. They freeze where heat does not reach and cold air does:</p>
            <ul>
              <li>Supply lines inside exterior walls, especially kitchen sinks on the north or west side of the house</li>
              <li>Crawlspaces, unheated basements and attached garages</li>
              <li>Outdoor hose bibs and the pipe just inside the wall behind them</li>
              <li>Sunrooms, porches and additions with little insulation underneath</li>
              <li>Pipes near basement windows, dryer vents and gaps in the rim joist</li>
            </ul>

            <h2 id="before">Before the first freeze</h2>
            <Checklist
              items={[
                "Disconnect garden hoses and shut the inside valve that feeds each outdoor faucet, then open the outside faucet to drain it",
                "Insulate exposed pipes in crawlspaces, garages and unheated basements with foam pipe sleeves",
                "Seal gaps around the rim joist, basement windows and where pipes and cables come through walls",
                "Find your main water shutoff and make sure it turns. Label it.",
                "Drain and shut off irrigation systems and outdoor kitchens",
              ]}
            />

            <h2 id="cold-snap">During a cold snap</h2>
            <Checklist
              items={[
                "Open sink cabinet doors on outside walls so room heat reaches the pipes",
                "Let a slow drip run from faucets fed by pipes that have frozen before",
                "Keep the thermostat steady day and night instead of turning it way down",
                "Keep the garage door closed if water lines run through it",
                "Check that your boiler or furnace is running normally. A heating failure on the coldest night is the most common cause of frozen pipes.",
              ]}
            />
            <p>
              If your home heats with a hot-water boiler, a no-heat call in a cold snap is urgent for this reason. See{" "}
              <Link href="/boiler-repair">boiler repair</Link>.
            </p>

            <h2 id="away">If you are going away</h2>
            <Checklist
              items={[
                "Leave the heat set to at least 55 degrees",
                "Ask someone to check the house every day or two during cold weather",
                "For longer trips, consider shutting off the main water and opening a low faucet to drain pressure",
                "Leave cabinet doors open on outside walls",
              ]}
            />

            <figure className="not-prose">
              <PhotoFrame photo={photos.sewerSnow} aspect="4 / 3" priority sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">Winter does not stop the work. A sewer line dig in a snowy front yard.</figcaption>
            </figure>

            <h2 id="frozen">If a pipe freezes</h2>
            <p>
              The sign is usually a faucet that gives a trickle or nothing on a very cold morning while other faucets work. Here is how to handle it
              safely:
            </p>
            <ol>
              <li>Open the faucet the frozen line feeds, so melting water has somewhere to go and pressure stays low.</li>
              <li>Find the frozen section. It is usually where the pipe runs along an outside wall or through an unheated space.</li>
              <li>
                Warm it gently with a hair dryer, a space heater kept well away from anything flammable, or towels soaked in hot water. Start near the
                faucet and work back toward the frozen spot.
              </li>
              <li>Keep warming until full water pressure returns, then check the pipe for drips.</li>
            </ol>
            <p>
              <strong>Never use a torch or any open flame.</strong> It can overheat the pipe, damage fittings and start a fire inside the wall. If you
              cannot find or reach the frozen section, or you see a crack, shut off the main water and call.
            </p>

            <h2 id="permanent">Fixing a pipe that freezes every winter</h2>
            <p>
              If the same pipe freezes every cold snap, the habits above are a workaround. The real fix is changing why that pipe gets cold. Depending
              on the house, that can mean:
            </p>
            <ul>
              <li>Sealing and insulating the rim joist or crawlspace wall that lets cold air reach the pipe</li>
              <li>Insulating the wall cavity around a supply line on an exterior wall, often done while the wall is open for a repair</li>
              <li>Rerouting a short section of pipe from an outside wall to an interior wall or a heated basement ceiling</li>
              <li>Replacing an old outdoor faucet with a frost-free sillcock, which shuts the water off well inside the warm part of the wall</li>
              <li>Adding a shutoff and drain so a vulnerable line, like one to a garage or porch, can be emptied for the winter</li>
            </ul>
            <p>
              These are small jobs compared with repairing a burst pipe and the ceiling under it, and they are easiest to do in the fall before the
              first hard freeze.
            </p>

            <h2 id="burst">If a pipe bursts</h2>
            <p>
              Shut off the main water right away, then open a low faucet to drain the lines. Turn off power to anything near the water if you can do
              it from a dry spot. Then call <a href="tel:+12156663086">215.666.3086</a>. Emergency service is available around the clock. Our{" "}
              <Link href="/burst-pipe-repair">burst pipe repair</Link> page explains what happens next, and the{" "}
              <Link href="/blog/what-to-do-in-a-plumbing-emergency">plumbing emergency checklist</Link> covers the first few minutes for every
              common emergency.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line bg-surface">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Winter questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Pipe froze, or worse? Call the shop."
        text="24-hour emergency service across Bucks County, Montgomery County and Philadelphia. For winter prep like insulating pipes or replacing an outdoor faucet, send a request."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Burst and Frozen Pipe Repair", href: "/burst-pipe-repair", blurb: "Repairing the split and fixing the cause." },
          { label: "24-Hour Emergency Plumber", href: "/emergency-plumber", blurb: "Day and night, every day." },
          { label: "Boiler Repair", href: "/boiler-repair", blurb: "Keeping the heat on when it matters." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
