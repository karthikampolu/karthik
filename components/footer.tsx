import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import { profile } from "@/lib/profile";

const site = [
  { href: "/about", label: "About" },
  { href: "/my-work", label: "Work" },
  { href: "/certificates", label: "Certificates" },
  { href: "/resume", label: "Resume" },
  { href: "/digest", label: "Digest" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/schedule-a-call", label: "Schedule a call" },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-[color:var(--border)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent"
      />
      <Container className="max-w-6xl py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold text-[color:var(--text)]">{profile.name}</p>
            <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-[color:var(--text-muted)]">{profile.tagline}</p>
            <a href={`mailto:${profile.email}`} className="underline-fade mt-4 inline-block text-[14.5px] text-[color:var(--text)]">
              {profile.email}
            </a>
          </div>
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-faint)]">Site</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14px] md:grid-cols-1">
              {site.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[color:var(--text-muted)] transition-colors hover:text-[color:var(--text)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-faint)]">Elsewhere</p>
            <ul className="space-y-2 text-[14px]">
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
                  >
                    {s.label}
                    <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-[color:var(--border)] pt-6 text-[13px] text-[color:var(--text-faint)] sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>{profile.location}</p>
        </div>
      </Container>
    </footer>
  );
}
