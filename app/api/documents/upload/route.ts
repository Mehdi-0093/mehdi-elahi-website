import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { chunkText } from "@/lib/chunker";

export const runtime = "nodejs";
export const maxDuration = 60;

function requireAdmin(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return true; // not configured → open (dev only)
  const auth = req.headers.get("x-admin-key") ?? "";
  return auth === secret;
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return Response.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  let title: string | undefined;
  let year: number | null = null;
  let authors: string[] = [];
  let venue: string | null = null;
  let doi: string | null = null;
  let abstract: string | null = null;
  let buffer: Buffer;
  let storedPath: string | null = null;

  const contentType = req.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    let body: {
      storagePath?: string;
      title?: string;
      year?: string | number | null;
      authors?: string;
      venue?: string;
      doi?: string;
      abstract?: string;
    };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    title = body.title?.trim();
    year = body.year ? Number(body.year) : null;
    authors = body.authors
      ? String(body.authors)
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean)
      : [];
    venue = body.venue?.trim() || null;
    doi = body.doi?.trim() || null;
    abstract = body.abstract?.trim() || null;
    storedPath = body.storagePath?.trim() || null;

    if (!storedPath || !title) {
      return Response.json(
        { error: "storagePath and title are required" },
        { status: 422 }
      );
    }

    const { data: downloaded, error: dlError } = await supabase.storage
      .from("rag-documents")
      .download(storedPath);

    if (dlError || !downloaded) {
      return Response.json(
        { error: `Failed to read uploaded PDF from storage: ${dlError?.message ?? "unknown error"}` },
        { status: 500 }
      );
    }

    buffer = Buffer.from(await downloaded.arrayBuffer());
  } else {
    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return Response.json({ error: "Invalid form data" }, { status: 400 });
    }

    const file = formData.get("file") as File | null;
    title = (formData.get("title") as string | null)?.trim();
    year = formData.get("year") ? Number(formData.get("year")) : null;
    authors = formData.get("authors")
      ? String(formData.get("authors"))
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean)
      : [];
    venue = (formData.get("venue") as string | null)?.trim() || null;
    doi = (formData.get("doi") as string | null)?.trim() || null;
    abstract = (formData.get("abstract") as string | null)?.trim() || null;

    if (!file || !title) {
      return Response.json(
        { error: "file and title are required" },
        { status: 422 }
      );
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return Response.json({ error: "Only PDF files are supported" }, { status: 422 });
    }

    const arrayBuffer = await file.arrayBuffer();
    buffer = Buffer.from(arrayBuffer);
    const storagePath = `papers/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    const { error: uploadError } = await supabase.storage
      .from("rag-documents")
      .upload(storagePath, buffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      console.error("Storage upload error:", uploadError.message);
    } else {
      storedPath = storagePath;
    }
  }

  // ── Insert document record ────────────────────────────────────────────────
  const { data: doc, error: docError } = await supabase
    .from("rag_documents")
    .insert({
      title,
      authors,
      year,
      venue,
      doi,
      abstract,
      file_path: storedPath,
      file_size: buffer.byteLength,
      status: "processing",
    })
    .select("id")
    .single();

  if (docError || !doc) {
    console.error("[upload] docError:", docError);
    return Response.json(
      { error: `Failed to create document record: ${docError?.message ?? "unknown error"}` },
      { status: 500 }
    );
  }

  // ── Extract text and embed ────────────────────────────────────────────────
  try {
    const { extractText, getDocumentProxy } = await import("unpdf");
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const { totalPages, text } = await extractText(pdf, { mergePages: false });
    const rawText = (Array.isArray(text) ? text.join("\n\n") : String(text))
      .replace(/\u0000/g, "");
    const pageCount = totalPages ?? 0;

    const chunks = chunkText(rawText);

    if (!chunks.length) {
      await supabase
        .from("rag_documents")
        .update({ status: "error", error_msg: "No text extracted from PDF" })
        .eq("id", doc.id);
      return Response.json({ error: "No text extracted" }, { status: 422 });
    }

    // Insert chunks without embeddings first; /api/documents/embed fills them in batches
    const rows = chunks.map((c) => ({
      document_id: doc.id,
      chunk_index: c.chunkIndex,
      content: c.content,
      token_count: c.tokenCount,
      section_title: c.sectionTitle,
      page_number: c.pageNumber,
      embedding: null,
    }));

    const INSERT_BATCH = 25;
    for (let i = 0; i < rows.length; i += INSERT_BATCH) {
      const { error: chunkError } = await supabase
        .from("rag_chunks")
        .insert(rows.slice(i, i + INSERT_BATCH));
      if (chunkError) {
        throw new Error(
          [chunkError.code, chunkError.message, chunkError.details]
            .filter(Boolean)
            .join(" — ")
        );
      }
    }

    await supabase
      .from("rag_documents")
      .update({ chunk_count: chunks.length, page_count: pageCount })
      .eq("id", doc.id);

    return Response.json({
      ok: true,
      documentId: doc.id,
      chunks: chunks.length,
      pages: pageCount,
    });
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : typeof err === "object" && err !== null && "message" in err
        ? String((err as { message: unknown }).message)
        : JSON.stringify(err);
    console.error("[ingest] error:", msg);
    await supabase
      .from("rag_documents")
      .update({ status: "error", error_msg: msg })
      .eq("id", doc.id);
    return Response.json({ error: `Ingestion failed: ${msg}` }, { status: 500 });
  }
}
