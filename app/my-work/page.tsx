import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Tilt from "@/components/fx/tilt";
import { Reveal } from "@/components/fx/motion";
import StatusBadge from "@/components/ui/status-badge";
import { projects } from "@/lib/projects";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Work — Karthikay Ampolu",
  description: "Products built and shipped, and research on Indian markets.",
};

export default function MyWorkPage() {
  return (
    <Container className="max-w-6xl py-16 md:py-24">
      <Reveal>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">Work</p>
        <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[0.95]">
          Things I&apos;ve <span className="text-gradient">built.</span>
        </h1>
        <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-[color:var(--text-muted)]">
          A mix of shipped, shelved and in-progress products, plus research on Indian markets. Each one taught me something different.
        </p>
      </Reveal>

      <h2 className="mb-6 mt-16 font-mono text-[12px] uppercase tracking-[0.2em] text-[color:var(--text-faint)]">Products</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const link = p.links[0];
          return (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Tilt className="rounded-[28px]">
                <a
                  href={link?.href ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ring-gradient relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[28px] bg-[color:var(--surface)] p-8"
                >
                  <div aria-hidden className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-[color:var(--accent-2)]/15 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                  <div className="flex items-start justify-between gap-4" style={{ transform: "translateZ(30px)" }}>
                    <h3 className="font-display text-3xl font-semibold text-[color:var(--text)]">{p.title}</h3>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-[color:var(--text-muted)]" style={{ transform: "translateZ(20px)" }}>
                    {p.longDescription}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-4" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-[12.5px] text-[color:var(--text-muted)]">
                          {t}
                        </span>
                      ))}
                    </div>
                    {link && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[14px] text-[color:var(--text)]">
                        {link.label} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </div>
                </a>
              </Tilt>
            </Reveal>
          );
        })}
      </div>

      <h2 className="mb-6 mt-20 font-mono text-[12px] uppercase tracking-[0.2em] text-[color:var(--text-faint)]">Research</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {profile.research.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <Tilt className="rounded-[28px]" max={8}>
              <div className="glass h-full rounded-[28px] p-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--accent-3)]">{r.kind}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[color:var(--text)]" style={{ transform: "translateZ(30px)" }}>
                  {r.title}
                </h3>
                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[color:var(--text-muted)]">
                  {r.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
