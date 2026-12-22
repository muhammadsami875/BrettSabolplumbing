import Link from "next/link";
import { CloudRain, Sun } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { PostAside, PostEnd, PostMeta, postMetadata } from "@/components/blog/PostParts";

const post = getPost("my-sewer-backs-up-when-it-rains");
export const metadata = postMetadata(post);

const toc = [
  { id: "test", label: "Rain backup or ordinary clog?" },
  { id: "causes", label: "Why rain reaches your sewer" },
  { id: "philadelphia", label: "If you live in Philadelphia" },
  { id: "suburbs", label: "Bucks and Montgomery County" },
  { id: "during", label: "What to do during the storm" },
  { id: "fixes", label: "Fixes that actually stop it" },
  { id: "log", label: "Keep a simple storm log" },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="on-navy bg-navy">
          <div className="container-site grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <Breadcrumbs tone="navy" items={[{ name: "Plumbing Guides", path: "/blog" }, { name: "Sewer Backs Up in Rain", path: `/blog/${post.slug}` }]} />
              <h1 className="text-display mt-6 font-black wide text-white">{post.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-on-navy">{post.excerpt}</p>
              <div className="mt-7">
                <PostMeta post={post} tone="navy" />
              </div>
            </div>
            <PhotoFrame photo={photos.yardDig} tone="navy" aspect="4 / 3" position="50% 65%" priority sizes="(min-width: 1024px) 460px, 92vw" className="w-full max-w-[30rem] lg:justify-self-end" />
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              If your basement drain runs fine for months and then brings up dirty water every time it pours, you do not have an ordinary clog. An
              ordinary clog does not care about the weather. Rain is putting extra water into a pipe that cannot carry it, and the job is to find out
              where that water gets in.
            </p>
            <p>
              The answer decides who fixes it and what it costs. Sometimes it is a cracked pipe in your yard. Sometimes it is a sump pump connected
              to the wrong line. Sometimes the public sewer in the street is simply full, and no amount of drain cleaning at your house will help.
            </p>

            <h2 id="test">Is it a rain backup or an ordinary clog?</h2>
            <div className="not-prose grid gap-4 sm:grid-cols-2">
              <div className="rounded-md bg-navy p-6 text-on-navy">
                <CloudRain aria-hidden className="size-7 text-sky" />
                <p className="mt-3 font-display text-lg font-extrabold text-white">Points to rain</p>
                <ul className="mt-3 space-y-2 text-[0.97rem]">
                  <li>It happens during or just after heavy rain</li>
                  <li>It happens even when nobody is using water</li>
                  <li>The water is thin, gray and mostly clear of solids</li>
                  <li>It drains away by itself hours later</li>
                </ul>
              </div>
              <div className="rounded-md border border-line p-6">
                <Sun aria-hidden className="size-7 text-red" />
                <p className="mt-3 font-display text-lg font-extrabold text-navy">Points to a clog</p>
                <ul className="mt-3 space-y-2 text-[0.97rem] text-muted">
                  <li>It happens in dry weather too</li>
                  <li>It starts when you shower, flush or run the washer</li>
                  <li>Several drains have been getting slower</li>
                  <li>It stays until somebody clears the line</li>
                </ul>
              </div>
            </div>
            <p>
              It can be both. A line that is half full of roots may cope on a dry day and fail in a storm. That is why clearing the pipe is still the
              usual first step, even when the timing says rain.
            </p>

            <h2 id="causes">How rainwater gets into a sewer line</h2>
            <h3>Cracks and open joints in your lateral</h3>
            <p>
              The lateral is the buried pipe between your house and the public sewer. In many older homes it is clay, laid in short sections with a
              joint every few feet. When the soil is soaked, groundwater pushes in through every loose joint and crack. The same gaps let tree roots
              in, so leaking laterals and root clogs often come as a pair.
            </p>
            <h3>A sump pump or downspout tied into the sewer</h3>
            <p>
              Decades ago it was common to send roof water or sump pump water into the sanitary line. A sump pump can add a great deal of water in a
              storm, all of it going into a pipe sized for sinks and toilets. Many towns now prohibit it. Falls Township, which covers part of
              Levittown, is one that bars sump pumps and roof drains from the public sewer.
            </p>
            <h3>A public sewer that is full</h3>
            <p>
              When the main in the street fills up, water looks for the lowest open drain connected to it. If your basement floor drain sits below
              street level, that can be your house. The clue is that neighbors on the same block have trouble at the same time.
            </p>
            <h3>A sag in the line</h3>
            <p>
              A low spot already holding water has no room left when more arrives. See our guide to a{" "}
              <Link href="/blog/bellied-sewer-line-signs-and-fixes">bellied sewer line</Link> if yours clogs in dry weather as well.
            </p>

            <h2 id="philadelphia">If you live in Philadelphia</h2>
            <p>
              Many older parts of the city have combined sewers, where rain from the street and waste from homes share one pipe. In a hard storm that
              pipe can fill, and water can come back into basements.
            </p>
            <p>
              The Water Department runs a{" "}
              <a href="https://www.phila.gov/programs/basement-backup-protection-program/" target="_blank" rel="noopener noreferrer">
                Basement Backup Protection Program
              </a>{" "}
              for this problem. For homes that qualify, the city pays to install a backwater valve and to change downspouts where needed. The pipe
              from your house to the sewer has to be in good condition first. If it is broken, the city points owners to its zero-interest repair
              loan. Apply before you pay anyone for a valve.
            </p>

            <h2 id="suburbs">In Bucks and Montgomery County</h2>
            <p>
              Most suburban towns have separate pipes for storm water and sewage, so rain should never reach the sanitary line. When it does, it is
              coming through a defect or a wrong connection, on your property or along the street.
            </p>
            <p>
              In postwar neighborhoods in Levittown, Bensalem, Feasterville and Warminster, we look at the lateral first, because the pipe is old and
              the trees above it are full grown. If several houses back up together, call your sewer authority while it is happening. A crew that can
              see the main during the storm learns far more than one that comes the next day.
            </p>

            <h2 id="during">What to do while it is happening</h2>
            <ol>
              <li>Stop using water. Every flush and every load of laundry has to go somewhere.</li>
              <li>Keep children and pets out. Treat the water as sewage even if it looks clear.</li>
              <li>If water is near outlets, the panel or an appliance, stay out of the basement.</li>
              <li>Do not take the cap off a floor drain or cleanout. Pressure behind it can make things much worse.</li>
              <li>Ask a neighbor whether they have the same problem, then call.</li>
            </ol>
            <p>
              Our <Link href="/sewer-backup">sewer backup service</Link> page explains how the main line gets cleared. Emergency service is available
              24 hours at <a href="tel:+12156663086">215.666.3086</a>.
            </p>

            <h2 id="fixes">Fixes that actually stop it</h2>
            <div className="not-prose overflow-x-auto rounded-md border border-line">
              <table className="w-full min-w-[34rem] text-left text-[0.98rem]">
                <caption className="sr-only">Causes of rain backups and the fix for each</caption>
                <thead className="bg-surface text-navy">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-bold">Cause</th>
                    <th scope="col" className="px-5 py-3 font-bold">What stops it</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ["Roots and buildup", "Jetting the line clean, then checking why roots got in"],
                    ["Cracked or separated pipe", "Digging up and replacing the damaged section"],
                    ["Sump pump on the sewer", "Sending the pump discharge outside, away from the house"],
                    ["Downspouts on the sewer", "Disconnecting them and draining to the yard or storm system"],
                    ["Full public main", "A backwater valve, plus reports to the sewer authority"],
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
              A backwater valve is a one-way gate in your drain line. It lets waste out and closes when water tries to come back. There is one catch
              worth knowing. While it is closed, your own water cannot leave either, so you still have to stop using water during the storm. It also
              needs to be opened and cleaned now and then.
            </p>
            <p>
              Order matters. A valve on a broken pipe does not fix the pipe. Clear the line, find the defect, repair it, and then decide whether a
              valve is still needed. Our <Link href="/sewer-line-repair">sewer line repair</Link> page shows how a damaged section is replaced and
              the yard put back.
            </p>

            <h2 id="log">Keep a simple storm log</h2>
            <p>
              Write down four things each time: the date, roughly how hard it rained, how long after the rain started the water came up, and whether
              anyone was using water. Add a photo. Three entries usually show the pattern, and they give a plumber or the sewer authority something
              solid to work with. They also help if you make an insurance claim, since sewer backup cover is often a separate add-on to a homeowners
              policy.
            </p>
          </div>
          <PostAside toc={toc} />
        </div>
      </article>

      <PostEnd
        post={post}
        faqTitle="Rain and sewer questions"
        faqs={[
          { q: "Can I just plug the basement floor drain?", a: "A plug can hold water back at that one drain, but the pressure then moves to the next lowest opening, such as a basement shower or toilet. It also leaves you with no drain if a pipe or water heater leaks. Treat a plug as a stopgap and find the cause." },
          { q: "Is my sump pump allowed to drain into the sewer?", a: "In many local towns, no. Sump water belongs outside or in the storm system. If your pump discharge pipe joins the same pipe as your laundry or toilet, ask your township what it allows and have the connection moved." },
          { q: "Who is responsible if the public sewer is full?", a: "The municipality or sewer authority looks after the main. Your lateral is usually yours. Our guide on [who is responsible for the sewer line](/blog/who-is-responsible-for-the-sewer-lateral) covers Philadelphia and the suburbs." },
        ]}
        cta={{ title: "Drain backing up every time it rains?", text: "Call the shop and tell us when it started and what the weather was doing. We will clear the line and work out where the water is getting in." }}
        services={[
          { label: "Sewer Backup Service", href: "/sewer-backup", blurb: "Clearing the main line, day or night." },
          { label: "Sewer Line Repair", href: "/sewer-line-repair", blurb: "Replacing cracked and separated pipe." },
          { label: "Jet Drain Cleaning", href: "/jet-drain-cleaning", blurb: "Clearing roots and buildup." },
        ]}
      />
    </>
  );
}
