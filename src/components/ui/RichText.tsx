import Link from "next/link";
import { Fragment } from "react";

/**
 * Plain text with inline links written as [label](/path). Lets page and blog
 * content live in data files while internal links stay real <Link>s.
 */
export function RichText({ text, tone = "light" }: { text: string; tone?: "light" | "navy" }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const cls =
    tone === "navy"
      ? "font-semibold text-white underline decoration-sky/60 underline-offset-[0.2em] hover:decoration-sky"
      : "font-semibold text-brand underline decoration-brand/35 underline-offset-[0.2em] transition-colors hover:text-brand-700 hover:decoration-brand";
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href} className={cls}>
          {label}
        </Link>
      ) : (
        <a key={m.index} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => (typeof p === "string" ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>;
}

/** Strips link markup, for meta tags, schema and word counts. */
export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}
