import Image from "next/image";
import Link from "next/link";
import {
  Download,
  ArrowRight,
  Microscope,
  ShieldCheck,
  Layers,
  Code2,
  Cpu,
  Brain,
} from "lucide-react";
import { profile } from "@/data/profile";

const researchBadges = [
  { label: "Hardware Security", icon: ShieldCheck },
  { label: "Computer Architecture", icon: Layers },
  { label: "Agentic AI & EDA", icon: Brain },
  { label: "RTL & Formal Verification", icon: Code2 },
  { label: "Memory & GPU Systems", icon: Cpu },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] pt-[var(--nav-h)] transition-colors duration-250"
    >
      {/* Hero stage */}
      <div className="relative mx-auto max-w-[1440px]">
        {/* Architectural diagonal Collegiate Navy ribbon accent (top-left corner) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[260px] w-[72px] sm:block lg:h-[310px] lg:w-[88px]"
        >
          <svg
            viewBox="0 0 88 310"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 74,0 0,275" style={{ fill: "var(--navy)" }} />
            <line
              x1="82"
              y1="0"
              x2="0"
              y2="305"
              style={{ stroke: "var(--accent-trim)" }}
              strokeWidth="2"
              strokeOpacity="0.85"
            />
          </svg>
        </div>

        {/* Right-side cropped portrait & CREO Lab frame */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden md:w-[46%] lg:w-[42%] xl:w-[40%]">
          <Image
            src="/hero-bg.jpg"
            alt={`${profile.name} at CREO Lab, NC A&T State University`}
            fill
            priority
            unoptimized
            className="hero-portrait-img hero-img-default object-cover object-[86%_6%] transition-[filter] duration-300 md:object-[100%_0%] md:scale-[1.12] md:origin-top-right"
          />
          <Image
            src="/hero-bg-forest.jpg"
            alt={`${profile.name} at CREO Lab, NC A&T State University`}
            fill
            priority
            unoptimized
            className="hero-portrait-img hero-img-forest object-cover object-[86%_6%] transition-[filter] duration-300 md:object-[100%_0%] md:scale-[1.12] md:origin-top-right"
          />
          <div className="hero-wash-mobile absolute inset-0 md:hidden" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 75%, transparent) 12%, transparent 28%)",
            }}
          />
        </div>

        {/* Center-right clean 5-pillar research stack — sitting cleanly in the parchment transition to the LEFT of the portrait */}
        <div
          className="pointer-events-none absolute left-[43.5%] top-1/2 z-20 hidden -translate-y-1/2 lg:block xl:left-[44.5%]"
          aria-label="Core research domains"
        >
          <ul className="hero-research-list w-[212px] divide-y divide-[var(--border-strong)]/80 xl:w-[226px]">
            {researchBadges.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="hero-research-item flex items-center gap-2.5 py-2.5 text-[12px] font-medium tracking-[-0.01em] text-[var(--navy)] xl:text-[12.5px]"
              >
                <span className="hero-research-icon grid h-6 w-6 shrink-0 place-items-center rounded-md border border-[var(--border)] bg-white/90 text-[var(--navy)] shadow-2xs">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
                <span className="truncate">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Foreground content */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-14 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="max-w-[445px] xl:max-w-[490px]">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-text)]">
              Researcher &nbsp;·&nbsp; Engineer &nbsp;·&nbsp; Educator
            </p>

            <h1 className="mt-3.5 font-serif text-[46px] font-bold leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-[56px] lg:text-[62px]">
              {profile.name}
            </h1>

            <p className="mt-3 text-[16.5px] font-semibold text-[var(--navy)] sm:text-[17.5px]">
              Ph.D. Candidate · CREO Lab, NC A&amp;T State University
            </p>

            {/* Accent divider rule */}
            <div className="mt-4 h-[2px] w-24 rounded-full bg-[var(--accent-trim)] transition-colors duration-250" aria-hidden="true" />

            <p className="mt-4 max-w-[435px] font-serif text-[16px] italic leading-[1.6] text-[var(--body)]">
              Advancing secure, reliable, and intelligent computing systems from memory and
              architecture to AI-driven hardware design.
            </p>

            {/* 2 Streamlined Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/research"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--navy)] px-5 py-2.5 font-sans text-[14px] font-medium text-white shadow-[0_4px_14px_rgba(19,42,74,0.22)] transition-colors duration-150 hover:bg-[var(--navy-hover)]"
              >
                <Microscope className="h-4 w-4" />
                View Research
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.cvPath}
                download
                className="hero-cv-btn inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-5 py-2.5 font-sans text-[14px] font-medium text-[var(--ink)] shadow-xs transition-colors duration-150 hover:border-[var(--navy)] hover:bg-[var(--bg)]"
              >
                <Download className="h-4 w-4 text-[var(--navy)]" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
