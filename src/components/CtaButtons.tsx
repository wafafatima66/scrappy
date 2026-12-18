import Link from "next/link";
import React from "react";
import { PLAY_URL } from "@/lib/site";

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M4 2.6v18.8c0 .5.5.8.9.5l16-9.4a.6.6 0 0 0 0-1L4.9 2.1c-.4-.3-.9 0-.9.5z" />
  </svg>
);

// "Get it on Google Play": the click is reported and carries the visitor's source (see TrackClicks).
export const PlayBtn = ({ place, label = "Get it on Google Play" }: { place: string; label?: string }) => (
  <a className="lp-btn play" href={PLAY_URL} data-play="" data-track="play_store" data-place={place} target="_blank" rel="noopener noreferrer">
    <PlayIcon /> {label}
  </a>
);

export const WebBtn = ({ place, label = "Try it on the web" }: { place: string; label?: string }) => (
  <Link className="lp-btn ghost" href="/app/" data-track="try_web" data-place={place}>
    ✦ {label}
  </Link>
);
