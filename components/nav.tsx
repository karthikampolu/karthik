"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/lib/profile";

const links = [
  { href: "/about", label: "About" },
  { href: "/my-work", label: "Work" },
  { href: "/certificates", label: "Certificates" },
  { href: "/resume", label: "Resume" },
  { href: "/digest", label: "Digest" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 pl-4 transition-all duration-500 ${
          scrolled || open ? "glass bg-[color:var(--bg)]/85 shadow-[0_10px_40px_-16px_rgba(38,36,31,0.25)]" : "border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[color:var(--border-strong)] bg-[color:var(--surface)] font-display text-[14px] font-semibold">
            {profile.short}
          </span>
          <span className="hidden font-display text-[15px] font-medium text-[color:var(--text)] sm:block">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-3.5 py-1.5 text-[14px] transition-colors ${
                isActive(l.href) ? "text-[color:var(--text)]" : "text-[color:var(--text-muted)] hover:text-[color:var(--text)]"
              }`}
            >
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-[color:var(--surface)] ring-1 ring-[color:var(--border)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile.resume ? (
            <a
              href={profile.resume.pdf}
              download
              className="hidden items-center gap-1.5 rounded-full bg-[color:var(--text)] px-4 py-2 text-[13.5px] font-medium text-[color:var(--bg)] transition hover:-translate-y-px sm:inline-flex"
            >
              <Download size={14} /> Download CV
            </a>
          ) : (
            <Link
              href="/contact"
              className="hidden items-center rounded-full bg-[color:var(--text)] px-4 py-2 text-[13.5px] font-medium text-[color:var(--bg)] transition hover:shadow-[0_0_30px_-6px_var(--accent)] sm:inline-flex"
            >
              Let&apos;s talk
            </Link>
          )}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl text-[color:var(--text)] lg:hidden"
          >
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl bg-[color:var(--bg)]/95 p-2 lg:hidden"
            aria-label="Mobile"
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-[16px] ${
                    isActive(l.href) ? "bg-[color:var(--surface)] text-[color:var(--text)]" : "text-[color:var(--text-muted)]"
                  }`}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
