import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogShell from "@/components/BlogShell";
import PostBody from "@/components/PostBody";
import { POSTS, formatDate, postBySlug, readMinutes } from "@/content/posts";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.title} | Patchlet`,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: { title: p.title, description: p.description, url: `/blog/${p.slug}/`, type: "article", publishedTime: p.date, images: ["/og.png"] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: ["/og.png"] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    image: `${SITE_URL}/og.png`,
    mainEntityOfPage: `${SITE_URL}/blog/${p.slug}/`,
    author: { "@type": "Organization", name: "Patchlet" },
    publisher: { "@type": "Organization", name: "Patchlet" },
  };
  const others = POSTS.filter((x) => x.slug !== p.slug);
  return (
    <BlogShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="lp-sec post">
        <nav className="post-crumbs" aria-label="Breadcrumb">
          <Link href="/blog/">← All posts</Link>
        </nav>
        <div className="blog-meta">
          <time dateTime={p.date}>{formatDate(p.date)}</time> · {readMinutes(p)} min read
        </div>
        <h1>{p.title}</h1>
        <p className="lp-sub">{p.description}</p>
        <PostBody blocks={p.body} />
        {others.length > 0 && (
          <section className="post-more" aria-label="More posts">
            <h2>Keep reading</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/blog/${o.slug}/`}>{o.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </BlogShell>
  );
}
