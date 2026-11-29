"use client";

import dynamic from "next/dynamic";

/** three.js only loads in the browser, after the page has painted. */
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export default function HeroSceneLazy({ className }: { className?: string }) {
  return <HeroScene className={className} />;
}
