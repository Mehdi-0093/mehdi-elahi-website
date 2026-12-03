import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { embedBatch } from "@/lib/openai";

export const runtime = "nodejs";
export const maxDuration = 60;

function requireAdmin(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return true;
  const auth = req.headers.get("x-admin-key") ?? "";
  return auth === secret;
}

function parseRetrySeconds(err: unknown): number {
  const msg = err instanceof Error ? err.message : String(err);
  const match = msg.match(/retry in\s+([\d.]+)s/i);
  if (match) return Math.min(Math.ceil(parseFloat(match[1])) + 2, 65);
  return 20;
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return Response.json({ error: "Supabase not configured" }, { status: 503 });
  }

  let body: { documentId?: string; batchSize?: number };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const documentId = body.documentId;
  const batchSize = Math.min(Math.max(Number(body.batchSize ?? 10), 1), 20);
  if (!documentId) {
    return Response.json({ error: "documentId is required" }, { status: 422 });
  }

  const [{ count: totalCount }, { data: pending, error: fetchErr }] = await Promise.all([
    supabase
      .from("rag_chunks")
      .select("id", { count: "exact", head: true })
      .eq("document_id", documentId),
    supabase
      .from("rag_chunks")
      .select("id, content")
      .eq("document_id", documentId)
      .is("embedding", null)
      .order("chunk_index", { ascending: true })
      .limit(batchSize),
  ]);

  if (fetchErr) {
    return Response.json({ error: fetchErr.message }, { status: 500 });
  }

  const total = totalCount ?? 0;

  if (!pending?.length) {
    await supabase
      .from("rag_documents")
      .update({ status: "ready", chunk_count: total })
      .eq("id", documentId);
    return Response.json({ ok: true, done: true, embedded: total, total });
  }

  let embeddings: number[][];
  try {
    embeddings = await embedBatch(pending.map((c) => c.content as string));
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return Response.json(
        {
          rateLimited: true,
          retryAfterSec: parseRetrySeconds(err),
          error: "Gemini embedding rate limit reached — retrying shortly",
        },
        { status: 429 }
      );
    }
    const msg = err instanceof Error ? err.message : String(err);
    await supabase
      .from("rag_documents")
      .update({ status: "error", error_msg: msg })
      .eq("id", documentId);
    return Response.json({ error: `Embedding failed: ${msg}` }, { status: 500 });
  }

  const updates = await Promise.all(
    pending.map((row, idx) =>
      supabase
        .from("rag_chunks")
        .update({ embedding: JSON.stringify(embeddings[idx]) })
        .eq("id", row.id)
    )
  );

  const failed = updates.find((u) => u.error);
  if (failed?.error) {
    const msg = failed.error.message;
    await supabase
      .from("rag_documents")
      .update({ status: "error", error_msg: msg })
      .eq("id", documentId);
    return Response.json({ error: `Failed to save embeddings: ${msg}` }, { status: 500 });
  }

  const { count: remainingCount } = await supabase
    .from("rag_chunks")
    .select("id", { count: "exact", head: true })
    .eq("document_id", documentId)
    .is("embedding", null);

  const remaining = remainingCount ?? 0;
  const embedded = Math.max(total - remaining, 0);
  const done = remaining === 0;

  if (done) {
    await supabase
      .from("rag_documents")
      .update({ status: "ready", chunk_count: total })
      .eq("id", documentId);
  }

  return Response.json({ ok: true, done, embedded, total });
}
