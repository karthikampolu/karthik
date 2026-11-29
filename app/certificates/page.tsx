import Image from "next/image";
import type { Metadata } from "next";
import { Download, ExternalLink, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/container";
import Tilt from "@/components/fx/tilt";
import { Reveal } from "@/components/fx/motion";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Certificates — Karthikay Ampolu",
  description: "Certifications earned by Karthikay Ampolu, with downloadable copies.",
};

export default function CertificatesPage() {
  const certs = profile.certificates;
  return (
    <Container className="max-w-6xl py-16 md:py-24">
      <Reveal>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--accent)]">Credentials</p>
        <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[0.95]">
          Certificates<span className="text-gradient">.</span>
        </h1>
        <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-[color:var(--text-muted)]">
          Verified credentials in markets and technology. Open any certificate to view it, or download the original PDF.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-7 md:grid-cols-2">
        {certs.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <Tilt className="rounded-[28px]" max={10}>
              <article className="ring-gradient overflow-hidden rounded-[28px] bg-[color:var(--surface)]">
                {c.image && (
                  <a
                    href={c.pdf ?? c.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[1.414] overflow-hidden bg-white"
                    style={{ transform: "translateZ(24px)" }}
                    aria-label={`Open ${c.title}`}
                  >
                    <Image src={c.image} alt={`${c.title} certificate issued by ${c.issuer}`} fill sizes="(max-width: 768px) 92vw, 560px" className="object-contain" />
                  </a>
                )}
                <div className="p-6" style={{ transform: "translateZ(36px)" }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-xl font-semibold leading-snug text-[color:var(--text)]">{c.title}</h2>
                      <p className="mt-1 text-[14px] text-[color:var(--text-muted)]">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                    <ShieldCheck className="shrink-0 text-[color:var(--accent-2)]" size={22} aria-hidden />
                  </div>
                  {c.detail && <p className="mt-3 font-mono text-[12.5px] text-[color:var(--accent)]">{c.detail}</p>}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {c.pdf && (
                      <a
                        href={c.pdf}
                        download
                        className="inline-flex items-center gap-2 rounded-full bg-[color:var(--text)] px-4 py-2 text-[14px] font-medium text-[color:var(--bg)] transition hover:shadow-[0_0_30px_-6px_var(--accent)]"
                      >
                        <Download size={15} /> Download PDF
                      </a>
                    )}
                    {c.pdf && (
                      <a href={c.pdf} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] text-[color:var(--text)]">
                        <ExternalLink size={15} /> View
                      </a>
                    )}
                    {c.verify && (
                      <a href={c.verify} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] text-[color:var(--text)]">
                        <ShieldCheck size={15} /> Verify
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
