import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { blogCategories, blogPosts, categoryName, formatDate, type BlogPost } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { blogSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Plumbing and Heating Guides for Homeowners | Brett Sabol",
  absoluteTitle: true,
  description:
    "Plain-spoken plumbing and heating guides from a Bucks County Master Plumber: water heaters, drains, sewer lines, boilers, frozen pipes and backflow testing.",
  path: "/blog",
});

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden rounded-md bg-surface ring-1 ring-line">
        <Image
          src={photos[post.photo].src}
          alt={photos[post.photo].alt}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
          placeholder="blur"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] motion-reduce:transition-none"
          style={{ objectPosition: post.photoPosition ?? "50% 50%" }}
        />
      </div>
      <p className="mt-4 text-sm text-subtle">
        <span className="font-bold text-brand">{categoryName(post.category)}</span>
        <span aria-hidden> · </span>
        {post.readMinutes} min read
      </p>
      <h3 className="mt-2 font-display text-[1.25rem] font-extrabold leading-snug text-navy group-hover:text-brand">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{post.excerpt}</p>
    </article>
  );
}

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const latest = blogPosts.filter((p) => p.slug !== featured.slug).slice(0, 3);
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-16">
          <Breadcrumbs items={[{ name: "Plumbing Guides", path: "/blog" }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="text-display font-black wide text-navy">Plumbing and heating guides from a Master Plumber</h1>
              <p className="text-lead mt-6 max-w-2xl text-muted">
                Straight answers to the questions homeowners and business owners in Bucks County, Montgomery County and Philadelphia ask us most.
                No scare tactics, no sales pitch.
              </p>
            </div>
            <a href={business.phone.href} className="flex items-center gap-4 rounded-md border border-line bg-surface p-5 transition-colors hover:border-brand">
              <Phone aria-hidden className="size-6 shrink-0 text-red" />
              <span>
                <span className="block text-sm text-muted">Need a plumber instead of an article?</span>
                <span className="tabular block font-display text-xl font-extrabold text-navy">{business.phone.display}</span>
              </span>
            </a>
          </div>
          <nav aria-label="Guide categories" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {blogCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex min-h-10 items-center rounded-sm border border-line-strong px-3.5 text-sm font-semibold text-navy transition-colors hover:border-brand hover:bg-brand-50 hover:text-brand"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Featured and latest */}
      <section aria-labelledby="blog-featured" className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <article className="group relative">
            <h2 id="blog-featured" className="sr-only">
              Featured guide
            </h2>
            <div className="overflow-hidden rounded-md ring-1 ring-line">
              <Image
                src={photos[featured.photo].src}
                alt={photos[featured.photo].alt}
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 760px, 92vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.02] motion-reduce:transition-none"
                style={{ objectPosition: featured.photoPosition ?? "50% 40%" }}
              />
            </div>
            <p className="mt-6 text-sm text-subtle">
              <span className="font-bold text-red">Featured</span>
              <span aria-hidden> · </span>
              <span className="font-bold text-brand">{categoryName(featured.category)}</span>
              <span aria-hidden> · </span>
              <time dateTime={featured.published}>{formatDate(featured.published)}</time>
            </p>
            <h3 className="mt-3 max-w-3xl font-display text-h2 font-extrabold leading-tight wide text-navy group-hover:text-brand">
              <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                {featured.title}
              </Link>
            </h3>
            <p className="text-lead mt-4 max-w-2xl text-muted">{featured.excerpt}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand">
              Read the guide <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </article>

          <div>
            <h2 className="font-display text-h3 font-extrabold text-navy">Also new</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {latest.map((p) => (
                <li key={p.slug} className="py-5">
                  <p className="text-sm font-bold text-brand">{categoryName(p.category)}</p>
                  <Link href={`/blog/${p.slug}`} className="mt-1 block font-display text-lg font-bold leading-snug text-navy hover:text-brand">
                    {p.title}
                  </Link>
                  <p className="mt-1 text-sm text-subtle">{p.readMinutes} min read</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* By category */}
      {blogCategories.map((c, i) => {
        const posts = blogPosts.filter((p) => p.category === c.id);
        if (!posts.length) return null;
        return (
          <section
            key={c.id}
            id={c.id}
            aria-labelledby={`cat-${c.id}`}
            className={`section-y scroll-mt-24 ${i % 2 === 0 ? "border-y border-line bg-surface" : ""}`}
          >
            <div className="container-site">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 id={`cat-${c.id}`} className="text-h2 font-extrabold wide text-navy">
                  {c.name}
                </h2>
                <p className="text-muted">{c.blurb}</p>
              </div>
              <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Rather have a plumber look at it?"
        text="Guides help you understand the problem. When you want it fixed, call the shop or send a request and we will get back to you."
      />

      <JsonLd data={blogSchema(blogPosts)} />
    </>
  );
}
