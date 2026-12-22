// Small building blocks for blog posts. Each post composes its own page from
// these and its own sections, so posts read and look different from each other.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { blogPosts, categoryName, formatDate, type BlogPost } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { blogPostingSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkIndex } from "@/components/sections/Lists";
import { FaqList, type Faq } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";

export function postMetadata(post: BlogPost): Metadata {
  return pageMetadata({
    title: post.metaTitle,
    absoluteTitle: true,
    description: post.description,
    path: `/blog/${post.slug}`,
    article: { published: post.published, modified: post.updated, section: categoryName(post.category) },
  });
}

export function PostSchema({ post }: { post: BlogPost }) {
  return (
    <JsonLd
      data={blogPostingSchema({
        slug: post.slug,
        title: post.title,
        description: post.description,
        published: post.published,
        updated: post.updated,
        image: photos[post.photo].src.src,
        section: categoryName(post.category),
        keywords: post.primaryKeyword,
      })}
    />
  );
}

/** Category, date, reading time and who wrote it. */
export function PostMeta({ post, tone = "light" }: { post: BlogPost; tone?: "light" | "navy" }) {
  const onNavy = tone === "navy";
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${onNavy ? "text-on-navy" : "text-subtle"}`}>
      <Link href={`/blog#${post.category}`} className={`font-bold ${onNavy ? "text-sky" : "text-brand"} hover:underline`}>
        {categoryName(post.category)}
      </Link>
      <time dateTime={post.published}>{formatDate(post.published)}</time>
      {post.updated ? (
        <span>
          Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
        </span>
      ) : null}
      <span>{post.readMinutes} minute read</span>
      <span>
        By <span className={`font-semibold ${onNavy ? "text-white" : "text-ink"}`}>{business.shortName}</span>, led by Master Plumber Brett Sabol
      </span>
    </div>
  );
}

/** Sticky side column: a table of contents and the phone number. */
export function PostAside({ toc }: { toc: { id: string; label: string }[] }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[calc(var(--header-h)+2rem)] space-y-6">
        <nav aria-label="In this guide" className="rounded-md border border-line p-6">
          <p className="font-display font-extrabold text-navy">In this guide</p>
          <ol className="mt-3 space-y-2 text-[0.95rem]">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-muted hover:text-brand hover:underline">
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="rounded-md bg-navy p-6 text-on-navy">
          <p className="font-display text-lg font-extrabold text-white">Need a plumber now?</p>
          <p className="mt-1 text-sm">24-hour emergency service across Bucks, Montgomery and Philadelphia.</p>
          <a
            href={business.phone.href}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm bg-red px-4 font-display font-bold text-white hover:bg-red-700"
          >
            <Phone aria-hidden className="size-4" />
            <span className="tabular">{business.phone.display}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Services that the post points readers to, then other posts in the same category. */
export function PostRelated({ post, services }: { post: BlogPost; services: { label: string; href: string; blurb: string }[] }) {
  const more = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const others = more.length ? more.slice(0, 4) : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <section aria-labelledby="post-related" className="section-y bg-surface">
      <div className="container-site grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <h2 id="post-related" className="text-h2 font-extrabold wide text-navy">
            Services mentioned in this guide
          </h2>
          <div className="mt-10">
            <LinkIndex items={services} />
          </div>
        </div>
        <div>
          <h2 className="font-display text-h3 font-extrabold text-navy">Keep reading</h2>
          <ul className="mt-6 space-y-6">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[6rem_1fr] gap-4">
                  <span className="overflow-hidden rounded-sm ring-1 ring-line">
                    <Image
                      src={photos[p.photo].src}
                      alt=""
                      sizes="96px"
                      className="aspect-square h-full w-full object-cover"
                      style={{ objectPosition: p.photoPosition ?? "50% 50%" }}
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-brand">{categoryName(p.category)}</span>
                    <span className="mt-1 block font-display font-bold leading-snug text-navy group-hover:text-brand">{p.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-8 inline-block font-semibold text-brand underline underline-offset-4">
            All plumbing guides
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Closing matter every post needs: questions, call to action, related links and schema. */
export function PostEnd({
  post,
  faqTitle,
  faqs,
  cta,
  services,
}: {
  post: BlogPost;
  faqTitle: string;
  faqs: Faq[];
  cta: { title: string; text: string };
  services: { label: string; href: string; blurb: string }[];
}) {
  return (
    <>
      <section aria-labelledby="post-faq" className="border-t border-line">
        <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="post-faq" className="text-h2 font-extrabold wide text-navy">
            {faqTitle}
          </h2>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand title={cta.title} text={cta.text} />
      <PostRelated post={post} services={services} />
      <PostSchema post={post} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
