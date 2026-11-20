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

const post = getPost("why-does-my-drain-keep-clogging");
export const metadata = postMetadata(post);

const causes = [
  {
    id: "grease",
    t: "Grease and food waste in the kitchen line",
    tell: "The kitchen sink is the one that keeps clogging, and it drains slowly for days before it stops.",
    fix: "Clearing a hole through grease buys a few weeks. Scouring the pipe wall clean with a water jetter removes the buildup that catches the next clog. After that, keep grease out of the sink.",
  },
  {
    id: "hair",
    t: "Hair and soap in bathroom drains",
    tell: "Tubs and bathroom sinks slow down gradually. You can often see hair caught at the stopper.",
    fix: "Remove and clean the stopper and trap. A simple strainer stops most of it from coming back.",
  },
  {
    id: "roots",
    t: "Tree roots in the sewer lateral",
    tell: "Several drains slow down at once, often worse in late summer and fall. The lowest drain in the house is the first to back up.",
    fix: "Jetting cuts and flushes roots out of the line. If the pipe is cracked or broken where they got in, that section has to be repaired, or they will keep coming back.",
  },
  {
    id: "sag",
    t: "A sag or belly in the pipe",
    tell: "The main line clogs every few months no matter what goes down it.",
    fix: "Waste settles in the low spot and builds up. Regular jetting manages it. Re-laying that section at the right slope fixes it.",
  },
  {
    id: "wipes",
    t: "Wipes and things that should not be flushed",
    tell: "The toilet or main line clogs, and when it is cleared, wipes or other material come out.",
    fix: "Even wipes labeled flushable do not break down the way toilet paper does. The fix is a household rule as much as a plumbing job.",
  },
  {
    id: "venting",
    t: "Poor venting or the wrong slope",
    tell: "Drains gurgle, toilets bubble when a sink drains, or a drain was added during a renovation and has never worked well.",
    fix: "Drains need air to flow and the right fall to carry waste. Correcting a vent or a badly pitched pipe is the only lasting fix.",
  },
];

const toc = [
  { id: "first-question", label: "The first question to ask" },
  ...causes.map((c, i) => ({ id: c.id, label: `${i + 1}. ${c.t.split(" in ")[0]}` })),
  { id: "chemicals", label: "Why chemicals make it worse" },
  { id: "when-to-call", label: "When to call" },
];

const faqs: Faq[] = [
  {
    q: "How often should a main sewer line be cleaned?",
    a: "Most homes never need scheduled cleaning. Homes with known root problems or a sag in the line often do well with a cleaning every year or two, timed before the problem returns.",
  },
  {
    q: "Is a drain that gurgles a problem?",
    a: "Occasional gurgling is common. Gurgling every time another fixture drains, or a toilet that bubbles when the washer empties, often points to a partial clog in the main line or a venting problem.",
  },
  {
    q: "Can I use a plunger on a double kitchen sink?",
    a: "Yes, but block the other drain with a wet rag or a second plunger first, or the pressure just escapes out the other side.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site py-10 sm:py-14 lg:py-16">
            <Breadcrumbs
              items={[
                { name: "Plumbing Guides", path: "/blog" },
                { name: "Repeat Drain Clogs", path: `/blog/${post.slug}` },
              ]}
            />
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-16">
              <h1 className="text-display font-black wide text-navy">{post.title}</h1>
              <p className="text-lead text-muted">{post.excerpt}</p>
            </div>
            <div className="mt-8 border-t border-line pt-5">
              <PostMeta post={post} />
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              A drain that clogs once is bad luck. A drain that clogs again and again is telling you something about the pipe. Clearing it each time
              treats the symptom. Finding the cause is what finally stops the calls.
            </p>

            <h2 id="first-question">The first question to ask: one drain or several?</h2>
            <p>
              If only one fixture keeps clogging, the problem is almost always in that fixture&apos;s trap or branch line. If several drains are slow,
              or water comes up in the basement floor drain or tub when you run water elsewhere, the problem is in the main line that they all share.
              That one question tells you which of the causes below to look at first.
            </p>

            {causes.map((c, i) => (
              <section key={c.id} aria-labelledby={c.id}>
                <h2 id={c.id}>
                  {i + 1}. {c.t}
                </h2>
                <p>
                  <strong>How to tell:</strong> {c.tell}
                </p>
                <p>
                  <strong>The real fix:</strong> {c.fix}
                </p>
                {c.id === "roots" ? (
                  <figure className="not-prose">
                    <PhotoFrame photo={photos.crewCleanouts} aspect="4 / 3.4" priority sizes="(min-width: 1024px) 720px, 92vw" />
                    <figcaption className="mt-3 text-sm text-subtle">
                      Setting new cleanout risers on a replaced sewer line, so the next cleaning is quick and goes straight down the line.
                    </figcaption>
                  </figure>
                ) : null}
              </section>
            ))}

            <h2 id="chemicals">Why chemical drain openers make it worse</h2>
            <p>
              Liquid drain openers are tempting because they are cheap and close at hand. They rarely clear a real clog, because the clog is often
              further down the line than the chemical can reach in any strength. What they do reach is the pipe, and older metal drains do not
              appreciate it.
            </p>
            <p>
              They also make the job dangerous for whoever opens the line next. If you have already poured something in, tell the plumber before
              any work starts.
            </p>

            <h2 id="when-to-call">When to call a plumber</h2>
            <ul>
              <li>Two or more drains are slow at the same time.</li>
              <li>Water or sewage comes up in the basement floor drain.</li>
              <li>The same drain has clogged more than twice in a few months.</li>
              <li>A plunger and cleaning the trap have not worked.</li>
              <li>You hear gurgling in one fixture when another drains.</li>
            </ul>
            <p>
              For single-fixture clogs, see <Link href="/drain-cleaning">clogged drain cleaning</Link>. For grease, roots and lines that keep coming
              back, <Link href="/jet-drain-cleaning">jet drain cleaning</Link> is usually the better tool. If wastewater is already backing up, go
              straight to <Link href="/sewer-backup">sewer backups</Link>, and if the pipe itself is broken,{" "}
              <Link href="/sewer-line-repair">sewer line repair</Link> explains what happens next.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Drain questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Same drain, same clog? Find the cause."
        text="Call the shop and tell us which drains are slow and how often it happens. We will clear it and tell you what is behind it."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Clogged Drain Cleaning", href: "/drain-cleaning", blurb: "Kitchen, bath and floor drains." },
          { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Scouring grease and roots off the pipe." },
          { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "When the main line is blocked." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
