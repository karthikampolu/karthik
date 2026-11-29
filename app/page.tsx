import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Download, Sparkles } from "lucide-react";
import Container from "@/components/ui/container";
import HeroSceneLazy from "@/components/fx/hero-scene-lazy";
import Portrait from "@/components/fx/portrait";
import Tilt from "@/components/fx/tilt";
import { CountUp, Reveal, RotatingWords } from "@/components/fx/motion";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { digestEntries } from "@/lib/digest-entries";

const STATS = [
  { to: 2, label: "Products shipped", suffix: "" },
  { to: 9, label: "Years of NSDL data analysed", suffix: "" },
  { to: 47, label: "Score in NISM–SEBI exam", suffix: "/50" },
  { to: 8.2, label: "B.Tech CGPA", suffix: "", decimals: 1 },
];

export default function Home() {
  const skills = Object.values(profile.skills).flat();
  const latest = digestEntries.filter((d) => !d.slug.endsWith("-prep")).slice(0, 3);

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative isolate -mt-[68px] flex min-h-[100svh] items-center overflow-hidden pt-[68px]">
        <HeroSceneLazy className="absolute inset-0 -z-10 opacity-60 md:left-[30%] md:opacity-100" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[color:var(--bg)] via-[color:var(--bg)]/70 to-transparent md:via-[color:var(--bg)]/40" />

        <Container className="max-w-6xl py-16">
          <div className="grid items-center gap-14 md:grid-cols-[1.25fr_1fr]">
            <div>
              <Reveal>
                <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--accent-2)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-2)]" />
                  </span>
                  MBA · FinTech &amp; AI · LPU
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 font-display text-[clamp(3rem,9vw,6.2rem)] font-bold leading-[0.92]">
                  <span className="block text-[color:var(--text)]">Karthikay</span>
                  <span className="text-gradient block">Ampolu</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 font-display text-[clamp(1.25rem,3vw,1.75rem)] text-[color:var(--text-muted)]">
                  <RotatingWords words={profile.roles} className="text-[color:var(--text)]" />
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-[color:var(--text-muted)]">{profile.tagline}</p>
              </Reveal>
              <Reveal delay={0.32}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/my-work"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--text)] px-6 py-3 text-[15px] font-medium text-[color:var(--bg)] transition hover:shadow-[0_0_40px_-6px_var(--accent)]"
                  >
                    See my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  {profile.resume ? (
                    <a
                      href={profile.resume.pdf}
                      download
                      className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium text-[color:var(--text)] transition hover:border-[color:var(--accent)]"
                    >
                      <Download size={16} /> Download resume
                    </a>
                  ) : (
                    <Link
                      href="/certificates"
                      className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium text-[color:var(--text)] transition hover:border-[color:var(--accent)]"
                    >
                      <Award size={16} /> Certificates
                    </Link>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mx-auto w-full max-w-[340px] md:max-w-[400px]">
              <Portrait />
            </Reveal>
          </div>
        </Container>

        <div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- SKILLS */}
      <section aria-label="Skills" className="relative border-y border-[color:var(--border)] bg-white/[0.015] py-5">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee gap-3">
            {[...skills, ...skills].map((s, i) => (
              <span
                key={`${s}-${i}`}
                aria-hidden={i >= skills.length}
                className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[color:var(--border-strong)] px-4 py-1.5 text-[14px] text-[color:var(--text-muted)]"
              >
                <Sparkles size={12} className="text-[color:var(--accent)]" /> {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- STATS */}
      <section>
        <Container className="max-w-6xl py-20">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <Tilt max={8} className="rounded-2xl">
                  <div className="glass h-full rounded-2xl p-5 md:p-6">
                    <p className="text-gradient font-display text-[clamp(2rem,5vw,3rem)] font-bold leading-none" style={{ transform: "translateZ(30px)" }}>
                      <CountUp to={s.to} decimals={s.decimals ?? 0} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-[13.5px] text-[color:var(--text-muted)]">{s.label}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ WORK */}
      <section>
        <Container className="max-w-6xl py-12">
          <SectionHead eyebrow="Selected work" title="Products & research" href="/my-work" cta="All work" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Tilt className="rounded-3xl">
                  <a
                    href={p.links[0]?.href ?? "/my-work"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ring-gradient relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-[color:var(--surface)] p-7"
                  >
                    <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[color:var(--accent)]/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                    <div style={{ transform: "translateZ(40px)" }}>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--accent-2)]">{p.status}</span>
                      <h3 className="mt-3 font-display text-3xl font-semibold text-[color:var(--text)]">{p.title}</h3>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[color:var(--text-muted)]">{p.longDescription}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between" style={{ transform: "translateZ(25px)" }}>
                      <div className="flex flex-wrap gap-2">
                        {p.stack.map((t) => (
                          <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-[12.5px] text-[color:var(--text-muted)]">
                            {t}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="shrink-0 text-[color:var(--text)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                  </a>
                </Tilt>
              </Reveal>
            ))}
            {profile.research.map((r, i) => (
              <Reveal key={r.title} delay={0.16 + i * 0.08}>
                <Tilt className="rounded-3xl" max={8}>
                  <div className="glass relative h-full overflow-hidden rounded-3xl p-7">
                    <div style={{ transform: "translateZ(30px)" }}>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--accent-3)]">Research · {r.kind}</span>
                      <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[color:var(--text)]">{r.title}</h3>
                      <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-[color:var(--text-muted)]">
                        {r.points.map((pt) => (
                          <li key={pt}>— {pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ EXPERIENCE */}
      <section>
        <Container className="max-w-6xl py-20">
          <SectionHead eyebrow="Journey" title="Experience & education" href="/about" cta="More about me" />
          <ol className="relative space-y-6 border-l border-[color:var(--border-strong)] pl-8 md:ml-4">
            {[
              ...profile.experience.map((e) => ({ k: "Work", title: e.role, org: e.org, period: e.period, points: e.points })),
              ...profile.education.map((e) => ({ k: "Study", title: e.degree, org: e.school, period: e.period, points: e.note ? [e.note] : [] })),
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <li className="relative">
                  <span aria-hidden className="absolute -left-[41px] top-2 grid h-5 w-5 place-items-center rounded-full border border-[color:var(--accent)] bg-[color:var(--bg)]">
                    <span className="h-2 w-2 rounded-full bg-[color:var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                  </span>
                  <div className="glass rounded-2xl p-5 transition hover:border-[color:var(--accent)]/40">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-lg font-semibold text-[color:var(--text)]">{item.title}</p>
                      <span className="font-mono text-[12px] text-[color:var(--text-faint)]">{item.period}</span>
                    </div>
                    <p className="text-[14.5px] text-[color:var(--accent)]">
                      {item.org} <span className="text-[color:var(--text-faint)]">· {item.k}</span>
                    </p>
                    {item.points.length > 0 && (
                      <ul className="mt-2 space-y-1 text-[14.5px] leading-relaxed text-[color:var(--text-muted)]">
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------------------------------------------------- CERTIFICATES */}
      <section>
        <Container className="max-w-6xl py-12">
          <SectionHead eyebrow="Credentials" title="Certificates" href="/certificates" cta="View all" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profile.certificates.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Tilt className="rounded-3xl">
                  <Link href="/certificates" className="ring-gradient block overflow-hidden rounded-3xl bg-[color:var(--surface)]">
                    {c.image && (
                      <div className="relative aspect-[1.414] overflow-hidden" style={{ transform: "translateZ(20px)" }}>
                        <Image src={c.image} alt={`${c.title} certificate`} fill sizes="(max-width: 640px) 90vw, 360px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-5" style={{ transform: "translateZ(30px)" }}>
                      <p className="font-display text-[17px] font-semibold text-[color:var(--text)]">{c.title}</p>
                      <p className="mt-1 text-[13.5px] text-[color:var(--text-muted)]">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------- DIGEST */}
      {latest.length > 0 && (
        <section>
          <Container className="max-w-6xl py-20">
            <SectionHead eyebrow="Writing" title="From the digest" href="/digest" cta="Read the digest" />
            <div className="grid gap-4 md:grid-cols-3">
              {latest.map((d, i) => (
                <Reveal key={d.slug} delay={i * 0.06}>
                  <Link href={`/digest/${d.slug}`} className="glass group flex h-full flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[color:var(--accent)]/40">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-faint)]">{d.readingTime}</span>
                    <p className="mt-3 font-display text-lg font-semibold leading-snug text-[color:var(--text)]">{d.title}</p>
                    <p className="mt-2 line-clamp-3 flex-1 text-[14px] leading-relaxed text-[color:var(--text-muted)]">{d.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[14px] text-[color:var(--accent)]">
                      Read <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ------------------------------------------------------------- CTA */}
      <section>
        <Container className="max-w-6xl py-12">
          <Reveal>
            <div className="ring-gradient relative overflow-hidden rounded-[32px] bg-[color:var(--surface)] px-7 py-16 text-center md:py-20">
              <div aria-hidden className="absolute left-1/2 top-0 h-72 w-[80%] -translate-x-1/2 rounded-full bg-[color:var(--accent)]/25 blur-[100px]" />
              <h2 className="relative font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-tight">
                Let&apos;s build something <span className="text-gradient">worth using.</span>
              </h2>
              <p className="relative mx-auto mt-4 max-w-lg text-[16px] text-[color:var(--text-muted)]">
                Product roles, research collaborations or just a good conversation about markets and software.
              </p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/schedule-a-call" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--text)] px-6 py-3 text-[15px] font-medium text-[color:var(--bg)] transition hover:shadow-[0_0_40px_-6px_var(--accent)]">
                  Schedule a call
                </Link>
                <Link href="/newsletter" className="glass inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-medium text-[color:var(--text)]">
                  Subscribe to the digest
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function SectionHead({ eyebrow, title, href, cta }: { eyebrow: string; title: string; href: string; cta: string }) {
  return (
    <Reveal className="mb-10 flex items-end justify-between gap-6">
      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">{eyebrow}</p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-[color:var(--text)]">{title}</h2>
      </div>
      <Link href={href} className="group hidden shrink-0 items-center gap-1 text-[14.5px] text-[color:var(--text-muted)] hover:text-[color:var(--text)] sm:inline-flex">
        {cta} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </Reveal>
  );
}
