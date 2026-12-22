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

const post = getPost("who-is-responsible-for-the-sewer-lateral");
export const metadata = postMetadata(post);

const toc = [
  { id: "parts", label: "The parts of a sewer connection" },
  { id: "suburbs", label: "Bucks and Montgomery County" },
  { id: "philadelphia", label: "Philadelphia: under the street too" },
  { id: "yours-or-main", label: "Your lateral or the main?" },
  { id: "repair", label: "What a repair involves" },
  { id: "insurance", label: "What insurance usually covers" },
  { id: "backup-steps", label: "If your sewer backs up" },
];

const faqs: Faq[] = [
  {
    q: "What part of the sewer line is the city responsible for?",
    a: "In Philadelphia, the main sewer that runs along the street. The pipe that connects your house to it is yours, including the section under the sidewalk and road. In the suburbs, ask your township or sewer authority, because the dividing line can be at the curb, the property line or the main.",
  },
  {
    q: "How do I find out where my township's responsibility starts?",
    a: "Call your municipal sewer authority or public works department and ask where their responsibility ends on a residential lateral. Ask whether they have a record of your connection, such as a cleanout at the curb or the location of the tap on the main.",
  },
  {
    q: "Does the township have to fix roots from a street tree?",
    a: "Not automatically. Roots that get into your lateral are usually treated as part of the lateral, wherever the tree is. Some municipalities handle it differently, so it is worth asking.",
  },
  {
    q: "Who pays if the main in the street is blocked?",
    a: "A blockage in the public main is the municipality's responsibility. A sign that it is the main: several neighbors have backups at the same time. Call the sewer authority right away in that case.",
  },
];

/** A labeled side view of a house sewer connection. */
function LateralDiagram() {
  return (
    <figure className="not-prose">
      <div className="rounded-md border border-line bg-surface p-5 sm:p-7">
        <svg viewBox="0 0 640 230" role="img" aria-labelledby="lat-title lat-desc" className="w-full">
          <title id="lat-title">Side view of a house sewer connection</title>
          <desc id="lat-desc">
            The building drain leaves the house, passes a cleanout, runs under the yard as the lateral, crosses the property line and the curb, and
            connects to the public sewer main under the street.
          </desc>
          <rect x="0" y="120" width="640" height="110" fill="#e4d6c3" />
          <rect x="0" y="112" width="440" height="8" fill="#7da35a" />
          <rect x="440" y="112" width="200" height="8" fill="#5b6472" />
          <rect x="40" y="40" width="110" height="80" fill="#fff" stroke="var(--color-navy)" strokeWidth="3" />
          <path d="M32 44 L95 6 L158 44" fill="none" stroke="var(--color-navy)" strokeWidth="3" />
          <text x="95" y="86" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--color-navy)">House</text>
          <path d="M150 150 L520 178" stroke="var(--color-brand)" strokeWidth="9" strokeLinecap="round" />
          <rect x="200" y="96" width="10" height="58" fill="var(--color-brand)" />
          <text x="205" y="88" textAnchor="middle" fontSize="12" fill="var(--color-ink)">Cleanout</text>
          <line x1="440" y1="60" x2="440" y2="228" stroke="var(--color-ink)" strokeDasharray="5 5" strokeWidth="1.5" />
          <text x="440" y="52" textAnchor="middle" fontSize="12" fill="var(--color-ink)">Property line and curb</text>
          <circle cx="560" cy="182" r="26" fill="#fff" stroke="var(--color-red)" strokeWidth="6" />
          <text x="560" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-red)">Public main</text>
          <text x="300" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--color-brand)">Lateral</text>
        </svg>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-sm bg-brand" /> Usually the owner&apos;s responsibility
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-sm bg-red" /> Usually the municipality&apos;s
          </span>
          <span className="text-subtle">The part under the street varies by town.</span>
        </div>
      </div>
    </figure>
  );
}

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-surface">
          <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:py-16">
            <PhotoFrame photo={photos.sewerDig} aspect="4 / 4.3" priority sizes="(min-width: 1024px) 380px, 92vw" className="order-2 mx-auto w-full max-w-[22rem] lg:order-1 lg:ml-0" />
            <div className="order-1 lg:order-2">
              <Breadcrumbs
                items={[
                  { name: "Plumbing Guides", path: "/blog" },
                  { name: "Sewer Lateral Responsibility", path: `/blog/${post.slug}` },
                ]}
              />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <div className="not-prose rounded-md border-l-4 border-brand bg-brand-50 p-6">
              <p className="font-display text-lg font-extrabold text-navy">The short answer</p>
              <p className="mt-2 text-ink">
                In Philadelphia, you are. The property owner is responsible for the sewer line from the house all the way to the city main, even
                the part under the sidewalk and the street. In Bucks and Montgomery County it depends on the town: some stop your responsibility at
                the curb or property line, others at the main. The main itself always belongs to the city, township or authority.
              </p>
            </div>

            <p>
              Most people never think about this until there is sewage in the basement and someone has to pay to fix it. A few minutes now can save a
              lot of confusion later. Here is how it usually works around Bucks County, Montgomery County and Philadelphia, and the questions worth
              asking your own municipality.
            </p>

            <h2 id="parts">The parts of a sewer connection</h2>
            <LateralDiagram />
            <ul>
              <li>
                <strong>Building drain.</strong> The pipes inside the house that collect waste from every fixture and carry it toward the street.
              </li>
              <li>
                <strong>Cleanout.</strong> A capped access pipe, inside near the front wall or outside near the house, used to clear the line.
              </li>
              <li>
                <strong>Lateral.</strong> The buried pipe from the house to the public sewer, running under your yard and often under the sidewalk and
                part of the street.
              </li>
              <li>
                <strong>Public main.</strong> The large sewer pipe under the street that collects from every house on the block.
              </li>
            </ul>

            <h2 id="suburbs">Bucks and Montgomery County townships</h2>
            <p>
              Sewer service in the suburbs is run by townships, boroughs and municipal authorities, and each sets its own rules. A common arrangement
              is that the owner is responsible for the lateral from the house to the property line or curb, and the authority is responsible from
              there to the main. Some places put the whole lateral, right up to the main, on the owner.
            </p>
            <p>
              The quickest way to know for sure is to call your sewer authority and ask. It also helps to ask whether there is a cleanout at the
              curb, because that often marks the dividing line.
            </p>

            <h2 id="philadelphia">Philadelphia: yours all the way to the main, even under the street</h2>
            <p>
              The city is direct about this. Property owners are responsible for repairs between the house and the water main or sewer in the street,{" "}
              <a href="https://www.phila.gov/2024-10-03-got-a-plumbing-defect-notice-heres-what-to-do/" target="_blank" rel="noopener noreferrer">
                even when the broken pipe is under the sidewalk or roadway
              </a>
              . That surprises a lot of homeowners, especially on rowhome blocks where the pipe is as old as the house.
            </p>
            <h3>What a Notice of Defect means</h3>
            <p>
              If the Water Department finds a leak or a break on your side, it can send you a Notice of Defect. The notice says where the problem was
              spotted, what you need to do and who to contact. It is not a fine by itself, but it does have a deadline. Call a plumber with the notice
              in your hand, because the location on it saves time.
            </p>
            <h3>Help paying for it</h3>
            <p>
              The city&apos;s{" "}
              <a href="https://water.phila.gov/help" target="_blank" rel="noopener noreferrer">
                Homeowner&apos;s Emergency Loan Program
              </a>
              , known as HELP, lends money at zero interest for water and sewer line repairs, paid back over 60 months on the water bill. For a sewer
              repair you generally need that Notice of Defect to qualify, and there are other conditions. Ask before the work starts, not after.
            </p>
            <h3>When the city is responsible</h3>
            <p>
              The city looks after the main sewer in the street and the storm drains. If the main is blocked or broken, that is a call to the Water
              Department. If water comes into your basement only when it rains hard, there is a separate city program for that. Our guide on{" "}
              <Link href="/blog/my-sewer-backs-up-when-it-rains">why a sewer backs up when it rains</Link> explains who qualifies.
            </p>

            <h2 id="yours-or-main">Is the problem in your lateral or the main?</h2>
            <p>
              Before anyone argues about who pays, it helps to know where the blockage or break actually is. A few clues point one way or the other:
            </p>
            <ul>
              <li>
                <strong>Only your house is affected.</strong> The problem is almost always in your building drain or lateral.
              </li>
              <li>
                <strong>Several houses on the street back up at once.</strong> That points to the public main. Call the sewer authority.
              </li>
              <li>
                <strong>The outside cleanout is full of water.</strong> The blockage is between that cleanout and the main, further toward the street.
              </li>
              <li>
                <strong>The outside cleanout is dry but the basement drain is backing up.</strong> The blockage is between the house and that
                cleanout, on your side.
              </li>
            </ul>
            <p>
              When the line is cleared, the plumber can usually tell you roughly how far down the line the blockage was. That distance, compared
              with where your property line or curb sits, often answers the question of whose pipe it was.
            </p>

            <h2 id="repair">What a lateral repair involves</h2>
            <p>
              Many lateral problems never need digging. Roots and grease come out with jetting, and the line runs normally afterwards. When a section
              has cracked, separated at a joint or collapsed, that section has to be replaced. The crew locates it, digs down to it, shores the trench
              if it is deep, replaces the damaged pipe and adds a cleanout if the house does not have a good one. Then the trench is backfilled in
              layers and compacted, and the lawn, driveway or sidewalk is put back.
            </p>
            <p>
              Work in the street or sidewalk often needs a permit from the township or city, and sometimes an inspection before the trench is closed.
              Ask about that when you get a quote so there are no surprises in the schedule.
            </p>

            <h2 id="insurance">What insurance usually covers</h2>
            <p>
              Standard homeowners policies often do not cover repairing a broken sewer lateral, and many exclude damage from a sewer backup unless
              you added a specific endorsement. Some policies and separate service line plans do cover the pipe. Read your policy, or ask your agent
              two direct questions: is sewer backup damage covered, and is repair of the sewer line itself covered.
            </p>
            <p>If you do file a claim, photos of the damage and a plumber&apos;s description of what failed make the process easier.</p>

            <h2 id="backup-steps">If your sewer backs up</h2>
            <ol>
              <li>Stop using water in the house.</li>
              <li>Ask a neighbor or two if they are having the same problem. If they are, call your sewer authority. It may be the main.</li>
              <li>
                If it is only your house, call a plumber to clear the line from a cleanout. See <Link href="/sewer-backup">sewer backups</Link>.
              </li>
              <li>
                Once it is flowing, find out why it blocked. Roots, grease or a broken section each have a different fix. Our guide on{" "}
                <Link href="/blog/why-does-my-drain-keep-clogging">why drains keep clogging</Link> explains the usual causes.
              </li>
            </ol>
            <p>
              When a lateral is broken, it gets dug up and replaced, and the yard, driveway or sidewalk is restored afterwards. Our{" "}
              <Link href="/sewer-line-repair">sewer line repair</Link> page shows how that comes together.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Lateral questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Sewer trouble on your side of the line?"
        text="Call the shop. We clear laterals, find out what is wrong and repair or replace them, then put the yard back."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "Digging, replacing and restoring." },
          { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "Clearing the main line fast." },
          { label: "Philadelphia service area", href: "/service-areas/philadelphia", blurb: "Northeast Philadelphia and beyond." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
