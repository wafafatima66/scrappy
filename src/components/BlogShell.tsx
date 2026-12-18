import Link from "next/link";
import React from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import { PlayBtn } from "./CtaButtons";
import TrackClicks from "./TrackClicks";

// Header and footer shared by the blog pages (same look as the landing page).
export default function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lp blog">
      <TrackClicks />
      <header className="lp-head">
        <Link href="/" className="lp-logo">
          <span className="orb" /> Patchlet
        </Link>
        <nav aria-label="Main">
          <Link href="/#layouts">Layouts</Link>
          <Link href="/#features">Features</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/#get">Get the app</Link>
        </nav>
        <PlayBtn place="blog-header" label="Google Play" />
      </header>
      <main>{children}</main>
      <footer className="lp-foot">
        <span>© {new Date().getFullYear()} Patchlet</span>
        <nav aria-label="Footer">
          <Link href="/blog/">Blog</Link>
          <Link href="/privacy/">Privacy</Link>
          <Link href="/delete-account/">Delete account</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
        </nav>
      </footer>
    </div>
  );
}
