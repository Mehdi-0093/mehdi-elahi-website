import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Projects & Skills",
  description:
    "End-to-end research systems and technical skills across hardware security, computer architecture, agentic AI & EDA, RTL & formal verification, and memory & GPU systems.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering & Systems"
        title="Projects & Technical Stack"
        description="End-to-end research systems and engineering infrastructure spanning hardware security, computer architecture, agentic AI & EDA, RTL & formal verification, and memory & GPU systems."
      />
      <Projects />
      <Skills />
    </>
  );
}
