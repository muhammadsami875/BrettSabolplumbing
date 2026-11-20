import Link from "next/link";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { FlowSteps } from "@/components/motion/PipeProgress";
import { PostAside, PostMeta, PostRelated, PostSchema, postMetadata } from "@/components/blog/PostParts";

const post = getPost("backflow-testing-requirements");
export const metadata = postMetadata(post);

const toc = [
  { id: "what-is-backflow", label: "What backflow is" },
  { id: "who", label: "Who needs testing" },
  { id: "how-often", label: "How often" },
  { id: "notice", label: "When the letter arrives" },
  { id: "test-day", label: "What happens on test day" },
  { id: "homes", label: "Homes that need testing" },
  { id: "fails", label: "If a device fails" },
];

const who = [
  { p: "Restaurants and food service", why: "Soda systems, dish machines, chemical dispensers and ice machines all connect to the supply." },
  { p: "Medical and dental offices", why: "Equipment that could push contaminated water back into the line." },
  { p: "Multi-unit and commercial buildings", why: "Usually a device on the main service, plus any on boilers or fire lines." },
  { p: "Buildings with fire sprinkler systems", why: "The sprinkler water sits in pipes for long periods and must not flow back." },
  { p: "Homes with lawn irrigation", why: "Sprinkler heads sit in soil where fertilizer and other chemicals are present." },
  { p: "Boilers with automatic fill", why: "Treated boiler water must never siphon back into drinking water." },
];

const faqs: Faq[] = [
  {
    q: "Is backflow testing required by Pennsylvania law?",
    a: "Pennsylvania requires public water systems to control cross connections, and water suppliers carry that out by requiring backflow devices where there is a risk and having them tested, usually every year. The exact rules come from your water supplier, so their notice is the document to follow.",
  },
  {
    q: "How long does a backflow test take?",
    a: "A single device usually takes well under an hour to test. Water to the building is off briefly during the test, so it helps to schedule it at a quiet time.",
  },
  {
    q: "Who sends the results to the water company?",
    a: "The certified tester fills out the test report. We give you a copy and get the results to your water supplier in the way they ask for.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-white">
          <div className="container-site grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:py-16">
            <figure className="order-2 mx-auto w-full max-w-[21rem] lg:order-1 lg:ml-0">
              <PhotoFrame photo={photos.kenworth} aspect="3 / 4" position="50% 66%" priority sizes="(min-width: 1024px) 340px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">&quot;Back Flow Certified&quot; on the truck door, under the Master Plumber license.</figcaption>
            </figure>
            <div className="order-1 lg:order-2">
              <Breadcrumbs
                items={[
                  { name: "Plumbing Guides", path: "/blog" },
                  { name: "Backflow Testing Requirements", path: `/blog/${post.slug}` },
                ]}
              />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-muted">{post.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              A letter from the water company saying your backflow preventer is due for testing can be confusing if you have never had one before.
              It is a routine requirement, it is usually yearly, and it is quick to take care of. Here is what it means and what to do.
            </p>

            <h2 id="what-is-backflow">What backflow is, in one paragraph</h2>
            <p>
              Water in the public supply normally flows one way: from the main into your building. If pressure in the main drops, say from a water
              main break or firefighters drawing heavily from a hydrant, water can be pulled backward out of buildings. If anything is connected to
              the plumbing that should never reach drinking water, like a boiler&apos;s treated water, a soda system or a lawn sprinkler sitting in
              fertilized soil, it can be pulled back with it. A backflow preventer is a valve assembly that stops that from happening.
            </p>

            <h2 id="who">Who usually needs backflow testing</h2>
            <p>
              Your water supplier decides which properties need a device and testing, based on the risk. These are the most common cases around here:
            </p>
            <div className="not-prose overflow-hidden rounded-md border border-line">
              <dl className="divide-y divide-line">
                {who.map((w) => (
                  <div key={w.p} className="grid gap-1 px-5 py-4 sm:grid-cols-[15rem_1fr] sm:gap-6">
                    <dt className="font-display font-bold text-navy">{w.p}</dt>
                    <dd className="text-[0.97rem] text-muted">{w.why}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p>
              Different devices suit different risks. Reduced pressure zone assemblies protect against the most serious hazards, double check valves
              cover lower risks, and pressure vacuum breakers are common on irrigation. Our <Link href="/backflow-testing">backflow testing</Link> page
              explains each one.
            </p>

            <h2 id="how-often">How often testing is required</h2>
            <p>
              In Pennsylvania, public water systems are required to control cross connections, and suppliers generally do that by requiring testable
              backflow devices to be tested at least once a year by a certified tester. A device is also tested when it is first installed and after
              it is repaired. Some suppliers set their own schedule or send reminders, so the notice from your supplier is the one to follow.
            </p>

            <h2 id="notice">When the letter from your water supplier arrives</h2>
            <p>
              The notice usually lists the device location, the due date and how results must be submitted. Do not ignore it. Suppliers can take
              enforcement steps, up to shutting off service, for devices that are not tested. Call a certified tester with the notice in hand, and
              schedule the test ahead of the deadline so there is time for a repair if the device does not pass.
            </p>

            <h2 id="test-day">What happens on test day</h2>
            <div className="not-prose">
              <FlowSteps
                steps={[
                  { title: "Find and inspect the device", text: "The tester checks that it is the right type for the hazard, installed correctly and accessible." },
                  { title: "Shut off water briefly", text: "The device is isolated, so water to the building is off for a short time." },
                  { title: "Test with a calibrated gauge", text: "Each check valve and the relief valve are tested to confirm they hold and open at the right pressures." },
                  { title: "Write it up", text: "The results go on a test report for you and for the water supplier." },
                ]}
              />
            </div>

            <h2 id="homes">Homeowners: when a house needs testing</h2>
            <p>
              Backflow testing is mostly a commercial requirement, but some homes have a testable device too. The most common is a lawn irrigation
              system, which usually has a pressure vacuum breaker or similar assembly near where the irrigation line leaves the house. Homes with a
              boiler on automatic fill, a fire sprinkler system or a well connected alongside public water can also have one.
            </p>
            <p>
              If you have received a notice and are not sure what device it refers to, look near the main water line in the basement and where any
              irrigation or sprinkler line branches off. Testable assemblies have small test cocks, the little valves a tester connects a gauge to.
            </p>

            <h2 id="fails">If a device fails</h2>
            <p>
              Failures are common, especially on devices that have not been tested in a while. The usual cause is debris or worn rubber parts inside
              the check valves. Most failed devices can be rebuilt with a repair kit and then retested. A device that is badly
              corroded, the wrong type for the hazard or installed somewhere it cannot be serviced may need replacing.
            </p>
            <p>
              Because Brett Sabol is both a Master Plumber and backflow certified, the test, any repair and the retest are handled by the same
              company. Restaurants have more to think about than the backflow device. See <Link href="/restaurant-plumbing">restaurant plumbing</Link>{" "}
              and <Link href="/commercial">commercial plumbing</Link> for the rest.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line bg-surface">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Backflow questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Backflow test due? Get it scheduled."
        text="Send a request with the notice from your water supplier, or call the shop. We test, repair if needed, and handle the paperwork."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Backflow Testing", href: "/backflow-testing", blurb: "Certified yearly tests and repairs." },
          { label: "Restaurant Plumbing", href: "/restaurant-plumbing", blurb: "Kitchens, restrooms, hot water and backflow." },
          { label: "Commercial Plumbing", href: "/commercial", blurb: "Offices, retail and multi-unit buildings." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
