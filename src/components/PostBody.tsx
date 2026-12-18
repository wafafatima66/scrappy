import React from "react";
import { Block } from "@/content/posts";
import { PlayBtn, WebBtn } from "./CtaButtons";

export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="post-body">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}>{b.x}</p>;
          case "h2":
            return <h2 key={i}>{b.x}</h2>;
          case "ul":
            return (
              <ul key={i}>
                {b.x.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.x.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ol>
            );
          case "tip":
            return (
              <aside key={i} className="post-tip">
                <b>Tip</b> {b.x}
              </aside>
            );
          case "src":
            return (
              <p key={i} className="post-src">
                <a href={b.href} target="_blank" rel="noopener noreferrer">
                  {b.label} ↗
                </a>
              </p>
            );
          case "cta":
            return (
              <aside key={i} className="post-cta">
                <h3>Make your first page today</h3>
                <p>Patchlet is a free scrapbook journal: one page a day, ready-made layouts with photo frames you tap to fill, tape, stamps and doodles.</p>
                <div className="lp-cta">
                  <PlayBtn place="post" />
                  <WebBtn place="post" />
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
