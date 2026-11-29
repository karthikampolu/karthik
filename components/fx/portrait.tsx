import Image from "next/image";
import Tilt from "@/components/fx/tilt";
import { profile } from "@/lib/profile";

/**
 * Holographic portrait card. Shows the photo when one is set in
 * lib/profile.ts, otherwise a glowing monogram.
 */
export default function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Orbit rings behind the card */}
      <div aria-hidden className="absolute inset-[-14%] animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-[color:var(--border-strong)]" />
      <div aria-hidden className="absolute inset-[-4%] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-[color:var(--accent-2)]/25" />
      <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(201,100,66,0.18),transparent_65%)] blur-2xl" />

      <Tilt max={16} className="float-y relative rounded-[28px]">
        <div className="ring-gradient relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#fffdf8] to-[color:var(--surface)] shadow-[0_30px_80px_-30px_rgba(38,36,31,0.35)]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,100,66,0.14),transparent_60%)]" />
          <div
            aria-hidden
            className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(38,36,31,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(38,36,31,0.05)_1px,transparent_1px)] [background-size:22px_22px]"
          />
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 768px) 80vw, 420px"
              className="object-cover object-top"
              style={{ transform: "translateZ(30px)" }}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center" style={{ transform: "translateZ(40px)" }}>
              <span className="text-gradient font-display text-[clamp(5rem,18vw,9rem)] leading-none">{profile.short}</span>
            </div>
          )}
          {/* Holographic sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-50 [background:linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.9)_45%,rgba(232,201,168,0.8)_55%,transparent_70%)] [background-size:250%_250%] animate-[shine_6s_linear_infinite]"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-2xl glass px-4 py-3" style={{ transform: "translateZ(60px)" }}>
            <p className="font-display text-[16px] font-semibold text-[color:var(--text)]">{profile.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">{profile.roles[1]}</p>
          </div>
        </div>
      </Tilt>
    </div>
  );
}
