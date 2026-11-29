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
      <div aria-hidden className="absolute inset-[-14%] animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-white/10" />
      <div aria-hidden className="absolute inset-[-4%] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-[color:var(--accent)]/20" />
      <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(165,148,255,0.35),transparent_65%)] blur-2xl" />

      <Tilt max={16} className="float-y relative rounded-[28px]">
        <div className="ring-gradient relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#171a2b] to-[#0a0b12]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(165,148,255,0.35),transparent_60%)]" />
          <div
            aria-hidden
            className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:22px_22px]"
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
              <span className="text-gradient font-display text-[clamp(5rem,18vw,9rem)] font-bold leading-none">{profile.short}</span>
            </div>
          )}
          {/* Holographic sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-40 [background:linear-gradient(115deg,transparent_30%,rgba(56,225,255,0.5)_45%,rgba(255,122,198,0.5)_55%,transparent_70%)] [background-size:250%_250%] animate-[shine_6s_linear_infinite]"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-2xl glass px-4 py-3" style={{ transform: "translateZ(60px)" }}>
            <p className="font-display text-[15px] font-semibold text-white">{profile.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">{profile.roles[1]}</p>
          </div>
        </div>
      </Tilt>
    </div>
  );
}
