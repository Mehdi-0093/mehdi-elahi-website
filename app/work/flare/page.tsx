import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  FileSearch,
  Scale,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "FLARE: Finding the Right Shade of Gray-Box Testing",
  description:
    "FLARE (Feedback-guided, Least-disclosure Agentic RTL Evaluation): an EDA + AI + LLM agentic workflow combining multi-agent reasoning, AST indexing, and Cadence JasperGold formal verification across 11 OpenTitan IPs.",
};

const headlineStats = [
  {
    value: "82.3%",
    label: "White-box security coverage",
    detail: "Up from 5.4% in spec-only black-box mode",
  },
  {
    value: "7.75%",
    label: "Average RTL disclosed",
    detail: "47.75% of the white-box citation baseline",
  },
  {
    value: "92.8%",
    label: "Formal proof rate",
    detail: "Proven with reachable cover checks in JasperGold",
  },
  {
    value: "81.5%",
    label: "Bug detection retention",
    detail: "Across 95 validated security bugs on 6 IPs",
  },
];

const visibilityModes = [
  {
    name: "Black-Box (D0)",
    access: "Spec only · 0% RTL",
    coverage: "5.4% coverage",
    tone: "border-[var(--border)] bg-white",
    badge: "bg-[var(--badge-bg)] text-[var(--muted)]",
    summary:
      "Protects IP confidentiality completely, but blind assertions miss internal signal names, control registers, and implementation-specific timing behavior.",
  },
  {
    name: "Iterative Gray-Box (FLARE)",
    access: "Policy-gated · 7.75% RTL",
    coverage: "82.3% coverage",
    tone: "border-[var(--accent-trim)] bg-white shadow-xs",
    badge: "bg-[#fbe9e9] text-[var(--accent-text)]",
    summary:
      "Uses formal-in-the-loop JasperGold feedback to disclose only the minimal, policy-authorized RTL facts needed to close verification gaps—recorded in an auditable ledger.",
  },
  {
    name: "White-Box (Reference)",
    access: "Unrestricted · 100% RTL",
    coverage: "100% baseline",
    tone: "border-[var(--border)] bg-white",
    badge: "bg-[var(--surface-soft)] text-[var(--navy)]",
    summary:
      "Maximizes verification visibility, but exposes full proprietary source code across trust boundaries and requires costly coordination between design and security teams.",
  },
];

const workflowStages = [
  {
    badge: "Stage A",
    title: "Multi-Agent SVA Synthesis & Formal Evaluation",
    icon: CheckCircle2,
    description:
      "Four specialized LLM agents (AG0–AG3) extract structured specs, derive control-flow FSMs, map security threats, and synthesize SystemVerilog Assertions (SVAs) with vacuity-checking cover properties. Cadence JasperGold evaluates bound assertions on the full RTL and returns proven, CEX, or unresolved verdicts.",
  },
  {
    badge: "Stage B",
    title: "Verification-Guided Progressive Disclosure",
    icon: ShieldCheck,
    description:
      "When JasperGold flags a binding failure, CEX, or unresolved proof, the Disclosure-in-the-Loop Agent (AG4) queries an AST-based slang RTL index across levels L1–L5 and filters candidates through Gate S (no secrets/masking/entropy internals) and Gate F (footprint budget ≤ τ), releasing the cheapest admissible fact first.",
  },
  {
    badge: "Stage C",
    title: "Auditable Disclosure Accounting",
    icon: FileSearch,
    description:
      "Every authorized release (including filtered CEX traces) is recorded in a Disclosure Ledger with its round, level, source file/lines, and policy gate decisions—measuring cumulative exposure by Depth, Volume, and Extent so teams can balance security gains against IP exposure.",
  },
];

const agents = [
  {
    id: "AG0",
    name: "Specification Agent",
    domain: "Design team",
    role: "Extracts structured security specifications from design documentation without exposing RTL.",
  },
  {
    id: "AG1",
    name: "FSM Generator",
    domain: "Security team",
    role: "Derives control-flow FSMs from the specification, linking states and transitions to source evidence.",
  },
  {
    id: "AG2",
    name: "Threat List Generator",
    domain: "Security team",
    role: "Identifies targeted assets, attacks, and severities across every FSM state and transition.",
  },
  {
    id: "AG3",
    name: "SVA Generator",
    domain: "Security team",
    role: "Synthesizes and iteratively refines SVAs + cover properties using JasperGold feedback and disclosures.",
  },
  {
    id: "AG4",
    name: "Disclosure-in-the-Loop",
    domain: "Design team",
    role: "Diagnoses formal verification gaps, queries the slang AST index, enforces Gate S & F, and logs releases.",
  },
];

const disclosureLevels = [
  { level: "L1", title: "Interface signatures", desc: "Port names, directions, and bit widths" },
  { level: "L2", title: "Internal declarations", desc: "Internal signals and reset values" },
  { level: "L3", title: "Behavioral summary", desc: "Plain-language control & datapath behavior" },
  { level: "L4", title: "Targeted excerpts", desc: "Minimal relevant RTL code lines" },
  { level: "L5", title: "Block-level context", desc: "Full local block with explicit justification" },
];

const engineeringPillars = [
  {
    icon: Workflow,
    title: "Tool-Grounded Multi-Agent Orchestration",
    text: "Rather than open-ended LLM prompting, every refinement round is anchored by deterministic Cadence JasperGold formal verdicts and cover-property reachability checks.",
  },
  {
    icon: Cpu,
    title: "AST-Indexed Structured RTL Retrieval",
    text: "A slang-based SystemVerilog AST parser builds a module-and-signature index so agents query exact declarations, dependencies, and control conditions instead of dumping raw RTL files.",
  },
  {
    icon: Sparkles,
    title: "Policy-Enforced, Auditable Autonomy",
    text: "Explicit sensitivity/footprint gates (Gate S & Gate F) plus a structured Disclosure Ledger turn autonomous LLM verification into a repeatable, auditable enterprise EDA workflow.",
  },
];

export default function FlareProjectPage() {
  return (
    <>
      <PageHeader
        eyebrow="EDA + AI + LLM Agentic Workflow Development · Submitted"
        title="FLARE: Finding the Right Shade of Gray-Box Testing"
        description="Feedback-guided, Least-disclosure Agentic RTL Evaluation — an end-to-end EDA + AI + LLM agentic workflow combining multi-agent reasoning, AST-based RTL indexing, and Cadence JasperGold formal-in-the-loop verification to maximize hardware security coverage while minimizing proprietary RTL exposure."
        action={
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--surface-soft)]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>
        }
      />

      <div className="mx-auto w-full max-w-[1200px] px-6 py-12 sm:px-8 sm:py-16">
        {/* Headline Metrics Strip */}
        <section
          aria-label="Key evaluation metrics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {headlineStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[var(--border)] bg-white p-5 shadow-2xs"
            >
              <div className="font-serif text-[32px] font-bold leading-none text-[var(--navy)]">
                {stat.value}
              </div>
              <div className="mt-2 text-[13.5px] font-semibold text-[var(--ink)]">
                {stat.label}
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-[var(--muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </section>

        {/* Section 1: Problem & Motivation */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            01 · Motivation
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            The Problem — How Gray Is Enough?
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[var(--body)]">
            Modern System-on-Chips (SoCs) integrate third-party IPs across strict
            organizational trust boundaries (IEEE 1735 / P3164). Security teams must verify
            hardware security properties without unrestricted RTL access—yet{" "}
            <strong className="font-semibold text-[var(--ink)]">
              more RTL is not necessarily the right RTL
            </strong>
            . FLARE treats cumulative RTL disclosure as an explicit optimization objective
            inside an automated EDA + AI agentic loop.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {visibilityModes.map((mode) => (
              <div key={mode.name} className={`rounded-lg border p-5 ${mode.tone}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-[var(--muted)]">
                    {mode.access}
                  </span>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${mode.badge}`}
                  >
                    {mode.coverage}
                  </span>
                </div>
                <h3 className="mt-3 text-[17px] font-semibold text-[var(--ink)]">
                  {mode.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--body)]">
                  {mode.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Architecture + Fig. 1 */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            02 · Framework Design
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            Architecture — Disclosure-in-the-Loop (EDA + AI Agentic Workflow)
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[var(--body)]">
            FLARE coordinates five specialized LLM agents across two trust domains—the
            privileged <strong>Design Team</strong> (holding full RTL, AST index, and
            Cadence JasperGold) and the restricted <strong>Security Team</strong> (seeing
            only specifications and policy-authorized disclosures). Only four controlled
            flows cross the trust boundary across iterative rounds{" "}
            <span className="font-mono text-[13.5px]">D0 &rarr; D1 &rarr; &hellip; &rarr; Dn</span>.
          </p>

          {/* Fig. 1: FLARE Architecture Diagram */}
          <figure className="mt-7 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-4 shadow-2xs sm:p-6">
            <div className="relative w-full">
              <Image
                src="/flare-architecture.png"
                alt="FLARE framework architecture: multi-agent disclosure-in-the-loop security verification workflow across Design Team and Security Team trust domains"
                width={2400}
                height={700}
                unoptimized
                className="h-auto w-full rounded-md"
              />
            </div>
            <figcaption className="mt-4 border-t border-[var(--divider)] pt-3 text-[13px] leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--ink)]">Figure 1.</strong> FLARE
              multi-agent, disclosure-in-the-loop architecture separating privileged formal
              evaluation and AST-indexed disclosure control (Design Team) from iterative SVA
              synthesis (Security Team).
            </figcaption>
          </figure>

          {/* 3-Stage Plain-English Walkthrough */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {workflowStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.badge}
                  className="rounded-lg border border-[var(--border)] bg-white p-5"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--navy)] px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-white">
                      {stage.badge}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--accent-trim)]" />
                  </div>
                  <h3 className="mt-3 text-[15.5px] font-semibold leading-snug text-[var(--ink)]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--body)]">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 5 Specialized LLM Agents */}
          <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)]/50 p-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--navy)]">
              Five-Agent LLM Pipeline (AG0 &ndash; AG4)
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-col rounded-lg border border-[var(--border)] bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[var(--navy)] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {agent.id}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-[var(--muted)]">
                      {agent.domain}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[13.5px] font-semibold leading-snug text-[var(--ink)]">
                    {agent.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[var(--body)]">
                    {agent.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Progressive Disclosure Ladder (L1–L5) */}
          <div className="mt-6 rounded-lg border border-[var(--border)] bg-white p-5">
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[var(--ink)]">
              <Scale className="h-4 w-4 text-[var(--accent-trim)]" />
              Progressive Disclosure Ladder (L1&ndash;L5, Cheapest Admissible Fact First)
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {disclosureLevels.map((item) => (
                <div
                  key={item.level}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-soft)]/70 p-3"
                >
                  <span className="font-mono text-[12px] font-bold text-[var(--accent-text)]">
                    {item.level}
                  </span>
                  <div className="mt-1 text-[13px] font-semibold text-[var(--ink)]">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[var(--muted)]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Evaluation + Fig. 2 */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            03 · Experimental Evaluation
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            Results Across 11 OpenTitan IPs &amp; 95 Validated Security Bugs
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[var(--body)]">
            Evaluated across 11 OpenTitan hardware designs—4 cryptographic cores (AES, KMAC,
            Ascon, Key Manager), 2 system blocks (SRAM Controller, RV Core Ibex RISC-V CPU),
            and 5 peripherals (GPIO, AON Timer, Pattgen, SPI Host, SPI Device). Every curve
            below tracks security coverage recovered as cumulative RTL exposure grows round
            by round.
          </p>

          {/* Fig. 2: 11 OpenTitan IP Coverage & JasperGold Results */}
          <figure className="mt-7 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-4 shadow-2xs sm:p-6">
            <div className="relative w-full">
              <Image
                src="/flare-results.png"
                alt="Security coverage, cumulative RTL disclosed, and Cadence JasperGold assertion and cover outcomes across 11 OpenTitan IPs"
                width={2400}
                height={1020}
                unoptimized
                className="h-auto w-full rounded-md"
              />
            </div>
            <figcaption className="mt-4 border-t border-[var(--divider)] pt-3 text-[13px] leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--ink)]">Figure 2.</strong>{" "}
              Per-round security coverage vs. cumulative RTL disclosed (%) across all 11
              OpenTitan IPs, with JasperGold assertion verdicts (upper bars) and cover
              reachability checks (lower bars). Mean coverage reaches 82.3% at 7.75% average
              RTL disclosure.
            </figcaption>
          </figure>

          {/* Key Quantitative Takeaways */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-[var(--border)] bg-white p-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
                High Coverage at Minimal Exposure
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--body)]">
                FLARE recovers{" "}
                <strong className="font-semibold text-[var(--ink)]">82.3%</strong> of
                white-box security coverage while disclosing only{" "}
                <strong className="font-semibold text-[var(--ink)]">7.75%</strong> of
                in-scope RTL (47.75% of the citation baseline). No IP exceeds 20% RTL
                disclosure, reaching 97.4% on AON Timer and 90.0% on GPIO.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-white p-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
                95 Validated Security Bugs (81.5% Retention)
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--body)]">
                Across 95 validated bugs (OpenTitan history, Hack@DAC ports, and
                countermeasure-disabling mutants) in 6 designs, FLARE retains{" "}
                <strong className="font-semibold text-[var(--ink)]">81.5%</strong> of
                white-box detections—and missed detections trace predictably to Gate S / F
                decisions logged in the ledger.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-white p-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
                Feedback Efficiency &amp; Explicit Stopping
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--body)]">
                At a tight 10% RTL budget, FLARE reaches{" "}
                <strong className="font-semibold text-[var(--ink)]">28.4%</strong>{" "}
                coverage vs. 16.0% for static and 9.2% for random disclosure. Its
                exchange-rate stopping rule (&lambda; = 2) keeps{" "}
                <strong className="font-semibold text-[var(--ink)]">99.2%</strong> of final
                coverage using 85.7% of disclosed lines.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: EDA + AI + LLM Agentic Workflow Engineering Highlights */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            04 · EDA + AI + LLM Agentic Workflow Development
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            Why This Matters for Agentic EDA Systems
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {engineeringPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)]/50 p-5"
                >
                  <Icon className="h-5 w-5 text-[var(--accent-trim)]" />
                  <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--body)]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Navigation / MehdiBot CTA */}
        <section className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-6 py-5">
          <div>
            <p className="text-[14.5px] font-semibold text-[var(--ink)]">
              Want to explore FLARE or discuss EDA + AI + LLM agentic workflows?
            </p>
            <p className="mt-0.5 text-[13px] text-[var(--muted)]">
              Ask MehdiBot directly or reach out for research collaborations and verification
              engineering roles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--navy)] px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[var(--navy-hover)]"
            >
              <Bot className="h-4 w-4" />
              Ask MehdiBot
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
