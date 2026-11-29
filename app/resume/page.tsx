import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Download, ExternalLink, Mail } from "lucide-react";
import Container from "@/components/ui/container";
import Tilt from "@/components/fx/tilt";
import { Reveal } from "@/components/fx/motion";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Resume — Karthikay Ampolu",
  description: "Download Karthikay Ampolu's resume: product, markets research and software.",
};

export default function ResumePage() {
  const r = profile.resume;
  return (
    <Container className="max-w-6xl py-16 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">Resume</p>
            <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[0.95]">
              One page, <span className="text-gradient">the whole story.</span>
            </h1>
            <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-[color:var(--text-muted)]">
              Founder of RunwayCRM, MBA in FinTech &amp; AI, B.Tech in Computer Science, with research on Indian markets.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {r ? (
                <>
                  <a
                    href={r.pdf}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--text)] px-6 py-3 text-[15px] font-medium text-[color:var(--bg)] transition hover:shadow-[0_0_40px_-6px_var(--accent)]"
                  >
                    <Download size={16} /> Download PDF
                  </a>
                  <a href={r.pdf} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] text-[color:var(--text)]">
                    <ExternalLink size={16} /> Open in new tab
                  </a>
                </>
              ) : (
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--text)] px-6 py-3 text-[15px] font-medium text-[color:var(--bg)]">
                  <Mail size={16} /> Request my resume
                </Link>
              )}
            </div>
            {r && <p className="mt-3 font-mono text-[12px] text-[color:var(--text-faint)]">Updated {r.updated}</p>}
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-12 space-y-6">
              {Object.entries(profile.skills).map(([group, items]) => (
                <div key={group}>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--text-faint)]">{group}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span key={s} className="rounded-full border border-[color:var(--border-strong)] px-3 py-1 text-[13.5px] text-[color:var(--text-muted)]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <Tilt className="rounded-[24px]" max={8}>
            <div className="ring-gradient overflow-hidden rounded-[24px] bg-[color:var(--surface)] p-2">
              {r?.image ? (
                <a href={r.pdf} target="_blank" rel="noopener noreferrer" className="relative block aspect-[0.773] overflow-hidden rounded-[18px] bg-white" style={{ transform: "translateZ(20px)" }}>
                  <Image src={r.image} alt={`${profile.name} resume, page 1`} fill sizes="(max-width: 1024px) 92vw, 560px" className="object-contain" />
                </a>
              ) : (
                <div className="space-y-6 rounded-[18px] bg-[color:var(--bg)] p-7">
                  <div>
                    <p className="font-display text-2xl font-bold">{profile.name}</p>
                    <p className="text-[14px] text-[color:var(--text-muted)]">{profile.location}</p>
                  </div>
                  <ResumeBlock title="Experience">
                    {profile.experience.map((e) => (
                      <Item key={e.org} title={`${e.org} — ${e.role}`} meta={e.period} points={e.points} />
                    ))}
                  </ResumeBlock>
                  <ResumeBlock title="Research">
                    {profile.research.map((x) => (
                      <Item key={x.title} title={x.title} meta={x.kind} points={x.points} />
                    ))}
                  </ResumeBlock>
                  <ResumeBlock title="Education">
                    {profile.education.map((e) => (
                      <Item key={e.school} title={e.degree} meta={e.period} points={[e.school, ...(e.note ? [e.note] : [])]} />
                    ))}
                  </ResumeBlock>
                </div>
              )}
            </div>
          </Tilt>
        </Reveal>
      </div>
    </Container>
  );
}

function ResumeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <p className="mb-3 border-b border-[color:var(--border)] pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--accent)]">{title}</p>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Item({ title, meta, points }: { title: string; meta: string; points: string[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[15px] font-semibold text-[color:var(--text)]">{title}</p>
        <span className="font-mono text-[11.5px] text-[color:var(--text-faint)]">{meta}</span>
      </div>
      <ul className="mt-1 space-y-0.5 text-[13.5px] leading-relaxed text-[color:var(--text-muted)]">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
