import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guidesFor } from "@/content/blog";

/** Guides that belong with a service or town page. Set in src/content/blog.ts (linkFrom). */
export function GuidesFor({ path }: { path: string }) {
  const posts = guidesFor(path);
  if (!posts.length) return null;
  return (
    <section aria-labelledby="page-guides" className="border-t border-line bg-white py-14 sm:py-16">
      <div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2 id="page-guides" className="font-display text-h3 font-extrabold text-navy">
          Helpful guides on this
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex items-start justify-between gap-6 py-4">
                <span>
                  <span className="block font-display text-lg font-bold leading-snug text-navy group-hover:text-brand">{p.title}</span>
                  <span className="mt-1 block text-[0.97rem] text-muted">{p.excerpt}</span>
                </span>
                <ArrowRight aria-hidden className="mt-1.5 size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
