import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Portrait from "@/components/fx/portrait";
import Tilt from "@/components/fx/tilt";
import { Reveal } from "@/components/fx/motion";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "About — Karthikay Ampolu",
  description: "How Karthikay Ampolu thinks about building, markets and learning.",
};

const PRINCIPLES = [
  { k: "01", t: "Knowledge compounds", d: "Small, consistent learning adds up in ways that are hard to see day to day and obvious in hindsight." },
  { k: "02", t: "Curiosity creates opportunities", d: "It turns a clunky form or a slow process into a reason to build something better." },
  { k: "03", t: "Always a student", d: "The best builders never stop asking basic questions. They just get better at asking them." },
];

export default function AboutPage() {
  return (
    <Container className="max-w-6xl py-16 md:py-24">
      <div className="grid items-center gap-14 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="mx-auto w-full max-w-[360px]">
          <Portrait />
        </Reveal>
        <div>
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">About</p>
            <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[0.95]">
              A student, <span className="text-gradient">first.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 text-[16.5px] leading-relaxed text-[color:var(--text-muted)]">
              <p>
                I studied computer science and am now working through an MBA in FinTech and AI, not because one path felt incomplete, but because
                building software and understanding the businesses it serves have always felt like the same problem, viewed from two angles.
              </p>
              <p>
                Most of what I&apos;ve built started as a small, specific irritation: information that was harder to find than it should be, a
                process that took ten steps instead of three, a workflow held together with spreadsheets and good intentions. Software, to me, is
                a medium for taking those irritations seriously.
              </p>
              <p>
                This site is a record of that: the things I&apos;ve shipped, the research I&apos;ve done on Indian markets, and the things I&apos;m
                learning along the way.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 grid gap-5 md:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={p.k} delay={i * 0.08}>
            <Tilt className="rounded-3xl" max={10}>
              <div className="glass h-full rounded-3xl p-7">
                <p className="text-gradient font-display text-5xl font-bold" style={{ transform: "translateZ(40px)" }}>
                  {p.k}
                </p>
                <p className="mt-4 font-display text-xl font-semibold text-[color:var(--text)]" style={{ transform: "translateZ(25px)" }}>
                  {p.t}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--text-muted)]">{p.d}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-6 font-display text-3xl font-bold">Education</h2>
          <div className="space-y-4">
            {profile.education.map((e) => (
              <div key={e.school} className="glass rounded-2xl p-5">
                <p className="font-display text-lg font-semibold text-[color:var(--text)]">{e.degree}</p>
                <p className="text-[14.5px] text-[color:var(--accent)]">{e.school}</p>
                <p className="mt-1 font-mono text-[12px] text-[color:var(--text-faint)]">
                  {e.period}
                  {e.note ? ` · ${e.note}` : ""}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mb-6 font-display text-3xl font-bold">Toolkit</h2>
          <div className="space-y-6">
            {Object.entries(profile.skills).map(([group, items]) => (
              <div key={group}>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--text-faint)]">{group}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full border border-[color:var(--border-strong)] bg-white/[0.02] px-3.5 py-1.5 text-[14px] text-[color:var(--text-muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--text)]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
