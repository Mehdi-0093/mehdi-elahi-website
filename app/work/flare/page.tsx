import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "FLARE: Finding the Right Shade of Gray-Box Testing",
  description:
    "Overview and headline results for FLARE — an EDA + AI + LLM agentic workflow for formal hardware security verification. Full manuscript and technical details available upon request.",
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
    detail: "Across 11 OpenTitan hardware IPs",
  },
  {
    value: "92.8%",
    label: "Formal proof rate",
    detail: "Verified in Cadence JasperGold",
  },
  {
    value: "81.5%",
    label: "Bug detection retention",
    detail: "Across 95 validated security bugs",
  },
];

const requestEmailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Request for Full Access — FLARE Paper & Technical Details"
)}&body=${encodeURIComponent(
  "Hi Mehdi,\n\nI saw the FLARE overview on your website and would like to request access to the full manuscript / technical details.\n\nName:\nAffiliation:\n"
)}`;

export default function FlareProjectPage() {
  return (
    <>
      <PageHeader
        eyebrow="EDA + AI + LLM Agentic Workflow Development · Under Review"
        title="FLARE: Finding the Right Shade of Gray-Box Testing"
        description="A high-level overview and headline results for FLARE (Feedback-guided, Least-disclosure Agentic RTL Evaluation)—an EDA + AI multi-agent workflow pairing LLM reasoning with formal verification to maximize hardware security coverage under minimal RTL exposure."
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

        {/* Section 1: Overview */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            01 · Overview
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            Disclosure-in-the-Loop (EDA + AI Agentic Workflow)
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[var(--body)]">
            Verifying security across proprietary third-party SoC IPs creates a fundamental
            tension: specification-only (black-box) verification misses critical internal
            logic, while full-RTL (white-box) access compromises design confidentiality.
            FLARE introduces an automated{" "}
            <strong className="font-semibold text-[var(--ink)]">
              EDA + AI + LLM agentic workflow
            </strong>{" "}
            that pairs multi-agent SystemVerilog Assertion (SVA) synthesis with Cadence
            JasperGold formal feedback and policy-gated, auditable RTL disclosure across an
            explicit trust boundary.
          </p>

          <figure className="mt-7 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-4 shadow-2xs sm:p-6">
            <div className="relative w-full">
              <Image
                src="/flare-architecture.png"
                alt="High-level FLARE multi-agent disclosure-in-the-loop architecture"
                width={2400}
                height={700}
                unoptimized
                className="h-auto w-full rounded-md"
              />
            </div>
            <figcaption className="mt-4 border-t border-[var(--divider)] pt-3 text-[13px] leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--ink)]">Figure 1.</strong>{" "}
              High-level FLARE multi-agent EDA + AI workflow separating privileged formal
              evaluation and disclosure control from iterative security assertion synthesis.
            </figcaption>
          </figure>
        </section>

        {/* Section 2: Key Results */}
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            02 · Key Results
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-bold text-[var(--ink)] sm:text-[30px]">
            Evaluation Across 11 OpenTitan IPs
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[var(--body)]">
            Across 11 OpenTitan hardware designs—spanning cryptographic cores, a memory
            controller, a RISC-V processor core, and peripherals—FLARE raises security
            coverage from <strong className="font-semibold text-[var(--ink)]">5.4%</strong>{" "}
            (black-box) to{" "}
            <strong className="font-semibold text-[var(--ink)]">82.3%</strong> of the
            white-box level while disclosing only{" "}
            <strong className="font-semibold text-[var(--ink)]">7.75%</strong> of in-scope
            RTL on average, and retains{" "}
            <strong className="font-semibold text-[var(--ink)]">81.5%</strong> of white-box
            bug detections across 95 validated security bugs.
          </p>

          <figure className="mt-7 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-4 shadow-2xs sm:p-6">
            <div className="relative w-full">
              <Image
                src="/flare-results.png"
                alt="FLARE security coverage vs. cumulative RTL disclosed across 11 OpenTitan IPs"
                width={2400}
                height={1020}
                unoptimized
                className="h-auto w-full rounded-md"
              />
            </div>
            <figcaption className="mt-4 border-t border-[var(--divider)] pt-3 text-[13px] leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--ink)]">Figure 2.</strong>{" "}
              Security coverage recovered vs. cumulative RTL disclosed (%) across all 11
              OpenTitan IPs, reaching 82.3% mean coverage at 7.75% average RTL disclosure.
            </figcaption>
          </figure>
        </section>

        {/* Section 3: Request Full Access */}
        <section className="mt-14 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-soft)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                <Lock className="h-3.5 w-3.5" />
                Full Technical Details Available Upon Request
              </div>
              <h2 className="mt-3 font-serif text-[22px] font-bold text-[var(--ink)] sm:text-[24px]">
                Request the Full Manuscript &amp; Implementation Details
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[var(--body)]">
                This work is currently under peer review. Detailed agent architectures,
                disclosure policy formulations, evaluation methodology, and technical
                artifacts are available upon request—please email Mehdi directly for full
                access.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row md:flex-col">
              <a
                href={requestEmailHref}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--navy)] px-5 py-2.5 text-[14px] font-medium text-white shadow-xs transition-colors hover:bg-[var(--navy-hover)]"
              >
                <Mail className="h-4 w-4" />
                Email Mehdi for Full Access
              </a>
              <Link
                href="/contact"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-5 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
              >
                <MessageSquare className="h-4 w-4 text-[var(--navy)]" />
                Use Contact Form
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
