import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

function requireAdmin(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return true;
  const auth = req.headers.get("x-admin-key") ?? "";
  return auth === secret;
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return Response.json({ error: "Supabase not configured" }, { status: 503 });
  }

  let body: { fileName?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const fileName = body.fileName?.trim();
  if (!fileName || !fileName.toLowerCase().endsWith(".pdf")) {
    return Response.json({ error: "A .pdf fileName is required" }, { status: 422 });
  }

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storagePath = `papers/${Date.now()}-${safeName}`;

  let { data, error } = await supabase.storage
    .from("rag-documents")
    .createSignedUploadUrl(storagePath);

  if (error && /not found/i.test(error.message)) {
    await supabase.storage.createBucket("rag-documents", { public: false });
    ({ data, error } = await supabase.storage
      .from("rag-documents")
      .createSignedUploadUrl(storagePath));
  }

  if (error || !data) {
    return Response.json(
      { error: `Failed to create upload URL: ${error?.message ?? "unknown error"}` },
      { status: 500 }
    );
  }

  return Response.json({
    ok: true,
    storagePath: data.path,
    token: data.token,
    signedUrl: data.signedUrl,
  });
}
