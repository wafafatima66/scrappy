import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { POSTS, formatDate, readMinutes } from "@/content/posts";

export const metadata: Metadata = {
  title: "Journaling and scrapbooking ideas | Patchlet blog",
  description: "Simple ideas, how-tos and habits for daily journaling and digital scrapbooking, from the Patchlet team.",
  alternates: { canonical: "/blog/" },
  openGraph: { title: "Patchlet blog: journaling and scrapbooking ideas", description: "Simple ideas, how-tos and habits for daily journaling and digital scrapbooking.", url: "/blog/", type: "website", images: ["/og.png"] },
};

export default function BlogIndex() {
  return (
    <BlogShell>
      <section className="lp-sec blog-top">
        <p className="lp-eyebrow">The Patchlet blog</p>
        <h1>Journaling and scrapbooking ideas</h1>
        <p className="lp-sub">Simple how-tos, page ideas and habits for keeping a daily scrapbook journal.</p>
      </section>
      <section className="lp-sec blog-list" aria-label="Posts">
        {POSTS.map((p) => (
          <article key={p.slug} className="blog-card">
            <div className="blog-meta">
              <time dateTime={p.date}>{formatDate(p.date)}</time> · {readMinutes(p)} min read
            </div>
            <h2>
              <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
            </h2>
            <p>{p.description}</p>
            <div className="blog-tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Link href={`/blog/${p.slug}/`} className="blog-more">
              Read the post →
            </Link>
          </article>
        ))}
      </section>
    </BlogShell>
  );
}
