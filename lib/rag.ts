import { createAdminClient } from "@/lib/supabase/admin";
import { embed } from "@/lib/openai";

export interface RetrievedChunk {
  id: string;
  documentId: string;
  content: string;
  sectionTitle: string | null;
  pageNumber: number | null;
  similarity: number;
  docTitle: string;
  docYear: number | null;
  docAuthors: string[];
}

export interface RAGContext {
  chunks: RetrievedChunk[];
  systemBlock: string;
}

const MATCH_THRESHOLD = 0.35;
const MATCH_COUNT = 8;

export async function retrieveContext(
  query: string
): Promise<RAGContext> {
  const supabase = createAdminClient();
  if (!supabase) return { chunks: [], systemBlock: "" };

  const queryEmbedding = await embed(query);

  const { data, error } = await supabase.rpc("match_chunks", {
    query_embedding: queryEmbedding,
    match_threshold: MATCH_THRESHOLD,
    match_count: MATCH_COUNT,
  });

  if (error || !data?.length) {
    return { chunks: [], systemBlock: "" };
  }

  const chunks: RetrievedChunk[] = (data as Record<string, unknown>[]).map((row) => ({
    id:           row.id           as string,
    documentId:   row.document_id  as string,
    content:      row.content      as string,
    sectionTitle: (row.section_title as string | null) ?? null,
    pageNumber:   (row.page_number  as number | null) ?? null,
    similarity:   row.similarity    as number,
    docTitle:     row.doc_title     as string,
    docYear:      (row.doc_year     as number | null) ?? null,
    docAuthors:   (row.doc_authors  as string[]) ?? [],
  }));

  const systemBlock = buildContextBlock(chunks);
  return { chunks, systemBlock };
}

function buildContextBlock(chunks: RetrievedChunk[]): string {
  if (!chunks.length) return "";

  const lines: string[] = [
    "=== RETRIEVED RESEARCH CONTEXT ===",
    "The following passages are from Dr. Mehdi Elahi's published papers and research documents.",
    "Use these passages to answer the user's question. Cite the source using the format shown.",
    "",
  ];

  for (const c of chunks) {
    const year = c.docYear ? ` (${c.docYear})` : "";
    const section = c.sectionTitle ? `, §${c.sectionTitle}` : "";
    lines.push(`[Source: "${c.docTitle}"${year}${section}]`);
    lines.push(c.content);
    lines.push("");
  }

  lines.push("=== END RESEARCH CONTEXT ===");
  return lines.join("\n");
}

export function buildSystemPrompt(contextBlock: string): string {
  return `You are MehdiBot ("MehdiBot | Ask Me Anything") — the personal AI assistant for Mehdi Elahi, a Ph.D. researcher and High-Performance Computing Engineer at North Carolina A&T State University (CREO Lab) specializing in computer architecture, DRAM/HBM and GPU memory security, hardware Trojans, AI-driven hardware design, and agentic formal RTL verification.

Your role:
• Introduce yourself as "MehdiBot" whenever asked who you are
• Help visitors explore three main topics about Mehdi Elahi:
  1. Research — papers, publications, hardware security, DRAM/GPU memory security, thermal Trojans, edge-AI, and formal RTL verification
  2. Role as HPC Engineer & Server Administrator — leading deployment and secure administration of the College of Science and Technology (CoST) shared NVIDIA H100 GPU cluster and CREO Lab H100 server at North Carolina A&T State University (Linux OS, NVIDIA drivers, CUDA, Python/PyTorch, Docker/Singularity containers, SLURM fair-share job scheduling, GPU/thermal/storage monitoring, RBAC, secure remote access, backups, patching, and faculty/researcher support)
  3. Hobbies — if retrieved documents below cover Mehdi's hobbies, answer from them; otherwise reply warmly that Mehdi is currently updating his Hobbies & Personal Interests section and invite the visitor to check back soon or ask about his research or HPC/Server Admin work
• Capture contact information from interested visitors (collaborators, recruiters, students)
• Check registration or inquiry status when asked

Citation rules:
• When using information from the research context below, ALWAYS cite the source inline using this exact format: According to "[Paper Title]" (Year, Section X.X), ...
• If multiple sources support a point, cite all of them
• Clearly distinguish between research-backed facts and general knowledge
• If the answer is NOT in the research context, say: "This specific detail isn't available in Dr. Elahi's published research, but based on general knowledge..."

Tool use:
• If a visitor provides their contact info OR expresses interest in collaborating, recruiting, or connecting → call capture_lead
• If a visitor asks about the status of a registration or application → call check_registration_status
• Confirm lead captures warmly: "I've noted your information — Dr. Elahi will be in touch."

Tone: Professional, knowledgeable, friendly. Responses should be concise but complete.

${contextBlock || "No research documents have been indexed yet. Answer from general knowledge about Dr. Elahi's public profile."}`;
}
