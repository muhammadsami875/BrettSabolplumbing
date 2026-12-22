import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPost } from "@/content/blog";
import { photos } from "@/content/photos";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PhotoFrame } from "@/components/sections/PhotoFrame";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostAside, PostMeta, PostRelated, PostSchema, postMetadata } from "@/components/blog/PostParts";

const post = getPost("why-is-my-boiler-losing-pressure");
export const metadata = postMetadata(post);

const toc = [
  { id: "normal", label: "What normal pressure looks like" },
  { id: "low", label: "If the gauge is low or zero" },
  { id: "clues", label: "Read the clues" },
  { id: "causes", label: "The five usual causes" },
  { id: "top-up", label: "Topping up pressure" },
  { id: "call", label: "When to call" },
];

const clues = [
  { see: "Water dripping from a pipe on the side of the boiler", means: "The relief valve is opening. Pressure is going too high when the boiler heats, then dropping as water is dumped." },
  { see: "Pressure jumps a lot as the boiler heats", means: "The expansion tank has likely lost its air charge or failed." },
  { see: "A damp spot, stain or crust on a pipe or radiator valve", means: "A slow leak somewhere in the heating loop." },
  { see: "Pressure drops slowly and you see no water anywhere", means: "A hidden leak in a wall, floor or slab, or a leak inside the boiler." },
  { see: "Pressure dropped right after you bled the radiators", means: "Normal. Bleeding releases air, and the system needs topping up afterwards." },
];

const faqs: Faq[] = [
  {
    q: "Is it dangerous if my boiler pressure is low?",
    a: "Low pressure is not dangerous in itself, but most boilers will shut down or heat poorly, and upper floors may lose heat. A boiler that keeps losing pressure is losing water, and the cause should be found before it causes damage.",
  },
  {
    q: "Is high boiler pressure dangerous?",
    a: "The relief valve is there to stop pressure from going too high, and it will open at its rated pressure, usually 30 psi on homes. A relief valve that opens often is a sign something needs repair, usually the expansion tank. Never cap or plug a relief valve.",
  },
  {
    q: "How often should I have to add water to my boiler?",
    a: "A healthy sealed hot-water system should rarely need water, apart from after bleeding radiators or a repair. Needing to top it up every week or two means water is going somewhere.",
  },
];

export default function Post() {
  return (
    <>
      <article>
        <header className="border-b border-line bg-brand-50">
          <div className="container-site grid items-end gap-10 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-16">
            <div>
              <Breadcrumbs
                items={[
                  { name: "Plumbing Guides", path: "/blog" },
                  { name: "Boiler Losing Pressure", path: `/blog/${post.slug}` },
                ]}
              />
              <h1 className="text-display mt-6 font-black wide text-navy">{post.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-muted">{post.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={post} />
              </div>
            </div>
            <PhotoFrame photo={photos.radiant} aspect="1 / 1" position="40% 60%" priority sizes="(min-width: 1024px) 380px, 92vw" className="mx-auto w-full max-w-[22rem] lg:mr-0" />
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-16">
          <div className="article">
            <p>
              A hot-water heating system is sealed. In theory, the same water goes around and around for years. So when the pressure gauge on your
              boiler keeps dropping, or you keep having to add water, it means water is leaving the system somewhere. The trick is figuring out
              where, and most of the clues are right there in the boiler room.
            </p>
            <p>This guide is about hot-water boilers with radiators, baseboard or radiant floors, the kind that have a pressure gauge on the front.</p>

            <h2 id="normal">What normal pressure looks like</h2>
            <p>
              Most residential hot-water boilers sit somewhere around <strong>12 to 15 psi when cold</strong>. As the water heats and expands,
              pressure rises, but it should stay comfortably under <strong>30 psi</strong>, which is where the relief valve on most home boilers
              opens. The label on your boiler or the installation manual gives the exact numbers for yours.
            </p>
            <p>
              The single most useful thing you can do is check the gauge a few times when the system is working well, cold in the morning and hot in
              the evening. Write the numbers down. Then you will know what normal is for your house.
            </p>

            <h2 id="low">If the gauge reads low, or zero</h2>
            <p>
              A gauge that sits below about 12 psi when the boiler is cold means there is not enough water in the system. You will often notice it
              upstairs first, because low pressure cannot push water up to the top floor. At or near zero, many boilers refuse to start at all. That is
              a safety feature, so do not try to work around it.
            </p>
            <p>Work through these in order before you add any water:</p>
            <ol>
              <li>Did someone bleed the radiators or drain part of the system recently? If so, it probably only needs topping up.</li>
              <li>Look for water on the floor, damp around radiator valves and drips from the relief valve pipe.</li>
              <li>Check that the valve on the cold water pipe feeding the boiler is open. It sometimes gets closed during other work.</li>
              <li>Tap the gauge lightly. Old gauges stick. If it reads zero while the radiators are hot upstairs, suspect the gauge.</li>
            </ol>
            <p>
              If the boiler is hot and the gauge is at zero, leave it alone. Turn it off, let it cool down fully and call. Putting cold water into a hot,
              nearly empty boiler can crack it.
            </p>

            <h2 id="clues">Read the clues around the boiler</h2>
            <div className="not-prose space-y-3">
              {clues.map((c) => (
                <div key={c.see} className="grid gap-2 rounded-md border border-line p-5 sm:grid-cols-[1fr_auto_1.2fr] sm:items-center sm:gap-5">
                  <p className="font-display font-bold text-navy">{c.see}</p>
                  <ArrowRight aria-hidden className="hidden size-5 text-brand sm:block" />
                  <p className="text-[0.97rem] text-muted">{c.means}</p>
                </div>
              ))}
            </div>

            <h2 id="causes">The five usual causes</h2>
            <h3>1. A failed expansion tank</h3>
            <p>
              The expansion tank is the small tank near the boiler that gives heating water room to expand. Inside is an air cushion behind a
              rubber diaphragm. Over time the air leaks out or the diaphragm fails, and the tank fills with water. Then every time the boiler fires,
              pressure spikes, the relief valve opens and dumps water, and the system ends up low when it cools. It is one of the most common
              causes and a straightforward repair.
            </p>
            <h3>2. A relief valve that leaks</h3>
            <p>
              Relief valves can wear and start to weep even at normal pressure. If the expansion tank checks out and pressure is never near 30 psi,
              the valve itself may need replacing. Never cap or plug a relief valve. It is a safety device.
            </p>
            <h3>3. A leak in the heating loop</h3>
            <p>
              Radiator valves, baseboard fittings, air vents and pipe joints can all seep slowly. Look for stains, white or green crust on fittings and
              damp spots under radiators. Radiant systems in concrete slabs can leak where you cannot see it at all, which is common in older{" "}
              <Link href="/service-areas/levittown">Levittown slab homes</Link>.
            </p>
            <h3>4. A fill valve that is not doing its job</h3>
            <p>
              Many systems have an automatic fill valve that keeps pressure topped up. If it fails closed, small losses add up and pressure keeps
              falling. If it lets by, pressure creeps too high and the relief valve opens. Either way, the valve needs attention.
            </p>
            <h3>5. A leak inside the boiler</h3>
            <p>
              Less often, the boiler&apos;s heat exchanger itself develops a leak. You might see water inside the boiler cabinet or on the floor
              beneath it. Depending on the boiler&apos;s age and type, this can be the point where replacement makes more sense than repair.
            </p>

            <figure className="not-prose">
              <PhotoFrame photo={photos.copperValves} aspect="4 / 3" sizes="(min-width: 1024px) 720px, 92vw" />
              <figcaption className="mt-3 text-sm text-subtle">Valves and fittings are where slow leaks usually start, long before anything fails outright.</figcaption>
            </figure>

            <h2 id="top-up">Topping up the pressure</h2>
            <p>
              If your system has a manual fill valve and you know how it works, you can bring pressure back up into the normal cold range. Do it with
              the boiler cool, add water slowly while watching the gauge, and stop at the cold pressure your boiler&apos;s label calls for.
            </p>
            <p>
              Topping up is fine once in a while. If you find yourself doing it every week, you are only replacing water that is leaking out, and
              fresh water brings fresh oxygen and minerals that corrode the system from the inside. That is the time to find the leak.
            </p>

            <h2 id="call">When to call</h2>
            <ul>
              <li>You have to add water more than once in a while.</li>
              <li>Water is coming out of the relief valve pipe.</li>
              <li>Pressure climbs near 30 psi when the boiler is hot.</li>
              <li>There is water on the floor or inside the boiler cabinet.</li>
              <li>The boiler has shut down on low pressure and will not restart.</li>
            </ul>
            <p>
              Our <Link href="/boiler-repair">boiler repair</Link> page covers the parts that usually need replacing, and{" "}
              <Link href="/radiant-heating">radiant heating</Link> covers floor and slab systems. If the house has lost heat in freezing weather,
              read the <Link href="/blog/how-to-prevent-frozen-pipes">frozen pipe guide</Link> while you wait for help. To catch the next problem
              early, see <Link href="/blog/boiler-service-visit-what-happens">what happens during a boiler service visit</Link>.
            </p>
          </div>

          <PostAside toc={toc} />
        </div>

        <section aria-labelledby="post-faq" className="border-t border-line">
          <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
              Pressure questions
            </h2>
            <FaqList items={faqs} />
          </div>
        </section>
      </article>

      <CtaBand
        title="Boiler keeps losing pressure? Let us find the leak."
        text="Call the shop with your gauge readings, hot and cold. For no heat in freezing weather, 24-hour emergency service is available."
      />
      <PostRelated
        post={post}
        services={[
          { label: "Boiler Repair", href: "/boiler-repair", blurb: "Expansion tanks, relief valves, pumps and leaks." },
          { label: "Radiant Heating", href: "/radiant-heating", blurb: "Floor and slab heating systems." },
          { label: "Heating", href: "/heating", blurb: "Boilers, radiant heat and water heaters." },
        ]}
      />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
