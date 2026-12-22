import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("restaurant-grease-line-maintenance");
export const metadata = postMetadata(post);

const plan = [
  { id: "daily", when: "Every shift", jobs: ["Scrape plates and wipe pans into the trash before they reach a sink", "Empty sink and floor drain strainers into the trash, not down the drain", "Collect fryer oil in its own container for pickup"] },
  { id: "weekly", when: "Every week", jobs: ["Run hot water through the least used floor drain so its trap stays wet", "Lift the floor drain grates and clean what is under them", "Note any sink that drains slower than last week"] },
  { id: "monthly", when: "On the trap schedule", jobs: ["Have the grease trap or interceptor emptied before it is full", "Check that lids, gaskets and baffles are in place", "File the hauler's receipt where a manager can find it"] },
  { id: "yearly", when: "Once or twice a year", jobs: ["Have the line between the sinks and the trap jetted", "Have the line from the trap to the street checked", "Book backflow testing for the same visit if it is due"] },
];

const toc = [
  { id: "why", label: "Why kitchen lines clog" },
  { id: "plan", label: "The maintenance plan" },
  { id: "warnings", label: "Warning signs" },
  { id: "myths", label: "Three habits that backfire" },
  { id: "rush", label: "If it backs up mid-service" },
  { id: "log", label: "The one-page log" },
  { id: "local", label: "Rules in your town" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Grease Line Maintenance", path: `/blog/${post.slug}` }]} />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-muted">{post.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <div className="self-end rounded-md bg-navy p-7 text-on-navy">
              <p className="font-display text-lg font-extrabold text-white">For managers in a hurry</p>
              <p className="mt-2 text-[0.97rem]">Print the plan below, tape it inside the dish room door, and put two jetting dates on the calendar today.</p>
              <a href="#plan" className="mt-4 inline-block font-semibold text-white underline underline-offset-4">
                Jump to the plan
              </a>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              Kitchen drains do not fail at three on a slow Monday. They fail at seven on a Saturday, with every table full and the dish machine running.
              That is not bad luck. It is the moment the line carries the most water, and a pipe that has been closing up for months finally has no room
              left.
            </p>
            <p>The good news for owners is that grease is one of the most predictable problems in plumbing. A short routine prevents most of it.</p>

            <h2 id="why">Why restaurant drain lines clog</h2>
            <p>
              Hot grease pours like water. A few feet down a cool pipe it turns to wax. Each batch leaves a thin coat, food scraps and starch stick to
              it, and the opening shrinks. Dish soap does not prevent this. It breaks grease up just long enough to move it further along, where it
              cools and settles again.
            </p>
            <p>
              A grease trap catches a lot of it, but only what reaches it. The stretch of pipe between your sinks and the trap has no protection at all,
              and in most kitchens that is where the trouble is.
            </p>

            <h2 id="plan">The maintenance plan</h2>
            <ol className="not-prose space-y-4">
              {plan.map((x) => (
                <li key={x.id} className="grid overflow-hidden rounded-md border border-line sm:grid-cols-[11rem_1fr]">
                  <p className="bg-brand-50 p-5 font-display text-lg font-extrabold leading-tight text-navy">{x.when}</p>
                  <ul className="space-y-2 p-5 text-[0.98rem]">
                    {x.jobs.map((j) => (
                      <li key={j} className="flex gap-3">
                        <span aria-hidden className="mt-1.5 size-3 shrink-0 rounded-[2px] border-2 border-brand" />
                        {j}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p>
              How often should the trap be emptied? A widely used rule is when grease and solids fill about a quarter of it. For a small under-sink trap
              in a busy kitchen that can be every couple of weeks. A large outdoor tank may go a few months. Your hauler can measure it, and your town
              may set its own limit.
            </p>
            <p>
              How often should the line be jetted? A sandwich shop may be fine once a year. A kitchen that fries all day should think about twice or
              more. Start with one cleaning, note how long the drains stay quick, and set the interval a little shorter than that.
            </p>

            <h2 id="warnings">Warning signs a backup is coming</h2>
            <ul>
              <li>The three-compartment sink takes longer to empty than it did last month</li>
              <li>A floor drain gurgles when the dish machine dumps</li>
              <li>A sour smell near the dish area in the morning</li>
              <li>Small flies around one particular drain</li>
              <li>Water sitting around a floor drain after mopping</li>
              <li>A restroom toilet bubbling while the kitchen is busy, which points to the main line</li>
            </ul>
            <p>
              Tell the closing crew to report these. Dishwashers notice a slow sink weeks before a manager does, and most of them never think to mention
              it.
            </p>

            <h2 id="myths">Three habits that backfire</h2>
            <h3>Pouring boiling water down the line</h3>
            <p>It moves the grease ten feet further on, where nobody can reach it as easily.</p>
            <h3>Relying on enzyme or degreaser products</h3>
            <p>
              Strong degreasers push grease straight through the trap and into the sewer, and many towns restrict them. Biological products may help keep
              a clean line clean, but they will not clear a coated one. Check your local rules before you buy either.
            </p>
            <h3>Snaking the same clog every month</h3>
            <p>
              A cable makes a hole through grease. Service carries on, and the hole closes. If you are paying for that visit more than twice a year,{" "}
              <Link href="/jet-drain-cleaning">jetting the line</Link> is likely to cost less in the end.
            </p>

            <figure className="not-prose grid gap-6 rounded-md border border-line bg-surface p-5 sm:grid-cols-[11rem_1fr] sm:items-center">
              <PhotoFrame photo={photos.restroom} aspect="1 / 1" priority sizes="180px" className="w-full max-w-[11rem]" />
              <figcaption className="text-[0.98rem] text-muted">
                <strong className="block font-display text-lg text-navy">Do not forget the restrooms</strong>
                They usually share the main line with the kitchen. If a restroom backs up during a rush, the grease line may be the reason.
              </figcaption>
            </figure>

            <h2 id="rush">If it backs up in the middle of service</h2>
            <ol>
              <li>Stop the dish machine and close the sinks on that line.</li>
              <li>Keep staff and food away from the water. Treat it as contaminated.</li>
              <li>Check the restrooms. If they are backing up too, it is the main line.</li>
              <li>Do not open the grease trap to relieve it. That can flood the kitchen.</li>
              <li>
                Call <a href="tel:+12156663086">215.666.3086</a>. Emergency service is available 24 hours.
              </li>
              <li>Ask your health department what it requires before you carry on serving. Sewage near food can mean closing until it is cleaned up.</li>
            </ol>

            <h2 id="log">Keep a one-page log</h2>
            <p>
              Put a sheet on a clipboard with five columns: date, what was done, who did it, what they found, and the next date. Trap pumping, jetting,
              drain repairs and backflow tests all go on it. When an inspector or a landlord asks, you have the answer in one place. When a drain slows
              down, you can see whether it has been four months or fourteen.
            </p>

            <h2 id="local">Rules in your town</h2>
            <p>
              Grease rules are local. Philadelphia, Bensalem, Langhorne and each of the other townships and sewer authorities can set their own trap
              sizes, cleaning schedules and record keeping. Ask your sewer authority for its requirements in writing. New owners should do it before
              signing a lease, since adding a trap to a kitchen that does not have one is a real expense.
            </p>
            <p>
              Pumping the trap is a job for a licensed grease hauler. The pipes on either side of it are ours. See{" "}
              <Link href="/restaurant-plumbing">restaurant plumbing</Link> for what we handle, and our guide to{" "}
              <Link href="/blog/backflow-testing-requirements">backflow testing</Link> if a notice has arrived from the water company.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Grease line questions"
        faqs={[
          { q: "Can the line be jetted while we are open?", a: "It is better before opening or after close, because the sinks on that line have to be out of use. Tell us your hours and planned work is fit around them." },
          { q: "What is the difference between a grease trap and an interceptor?", a: "Size and place, mostly. A trap is a small box indoors, near or under the sinks. An interceptor is a large tank, usually buried outside. Both slow the water so grease can float and be removed." },
          { q: "Who is responsible in a shared building?", a: "Your lease decides. Often the tenant looks after the kitchen line and trap, and the landlord looks after the shared main. Find out before there is a backup, not during one." },
        ]}
        cta={{ title: "Put your grease line on a schedule.", text: "Call the shop with your hours, your menu and the last time the line was cleaned. We will set up a first jetting and suggest how often to repeat it." }}
        services={[
          { label: "Restaurant Plumbing", href: "/restaurant-plumbing", blurb: "Kitchens, restrooms and hot water." },
          { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Washing grease off the pipe wall." },
          { label: "Backflow Testing", href: "/backflow-testing", blurb: "Certified yearly tests." },
        ]}
      />
    </>
  );
}
