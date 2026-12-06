"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const links = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/work", label: "Work" },
  { href: "/cv", label: "CV" },
] as const;

function ChipLogo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[var(--navy)]"
    >
      <path
        d="M11 3v4M16 3v4M21 3v4M11 25v4M16 25v4M21 25v4M3 11h4M3 16h4M3 21h4M25 11h4M25 16h4M25 21h4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
        style={{ fill: "var(--badge-bg)" }}
      />
      <text
        x="16"
        y="20"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        M
      </text>
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      style={{ backgroundColor: "var(--nav-bg)" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b backdrop-blur-md transition-all duration-200",
        scrolled
          ? "border-[var(--border-strong)] shadow-[0_2px_14px_rgba(19,42,74,0.06)]"
          : "border-[var(--border)]"
      )}
    >
      <nav className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-6 sm:px-8">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label={`${profile.name} — Home`}
        >
          <ChipLogo />
          <span className="font-serif text-[19px] font-bold tracking-[-0.01em] text-[var(--ink)]">
            {profile.name}
          </span>
          <span
            className="hidden h-4 w-px bg-[var(--border-strong)] sm:inline-block"
            aria-hidden="true"
          />
          <span className="hidden font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--muted)] sm:inline-block">
            Academic Portfolio
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-5 md:flex">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative py-1 font-sans text-[14px] font-medium transition-colors duration-150",
                  active
                    ? "text-[var(--navy)] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[var(--navy)]"
                    : "text-[var(--body)] hover:text-[var(--navy)]"
                )}
              >
                {label}
              </Link>
            );
          })}

          <Link
            href="/chat"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-sans text-[13px] font-medium transition-colors duration-150",
              pathname?.startsWith("/chat")
                ? "border-[var(--navy)] bg-[var(--badge-bg)] text-[var(--navy)]"
                : "border-[var(--border-strong)] bg-white text-[var(--body)] hover:border-[var(--navy)] hover:text-[var(--navy)]"
            )}
            title="MehdiBot | Ask Me Anything"
          >
            <Bot className="h-3.5 w-3.5 text-[var(--navy)]" />
            MehdiBot
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--navy)] px-4 py-2 font-sans text-[13.5px] font-medium text-white shadow-[0_2px_10px_rgba(19,42,74,0.18)] transition-colors duration-150 hover:bg-[var(--navy-hover)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-[var(--ink)] transition-colors hover:bg-[var(--surface-soft)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      {open ? (
        <div className="border-b border-[var(--border)] bg-[var(--bg)] md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-6 py-4 sm:px-8">
            {links.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 font-sans text-[15px] font-medium transition-colors",
                    active
                      ? "bg-[var(--badge-bg)] text-[var(--navy)]"
                      : "text-[var(--body)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
                  )}
                >
                  {label}
                </Link>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-3">
              <Link
                href="/chat"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-white px-3 py-2 font-sans text-[14px] font-medium text-[var(--body)]"
              >
                <Bot className="h-4 w-4 text-[var(--navy)]" />
                MehdiBot
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--navy)] px-3 py-2 font-sans text-[14px] font-medium text-white"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
