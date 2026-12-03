export interface TextChunk {
  content: string;
  chunkIndex: number;
  sectionTitle: string;
  pageNumber: number | null;
  tokenCount: number;
}

const CHUNK_CHARS = 2800;
const OVERLAP_CHARS = 300;

const HEADING_RE =
  /^(\d+\.?\d*\.?\s+[A-Z]|[IVX]+\.\s+|[A-Z][A-Z\s]{3,}$|#+\s|Abstract|Introduction|Conclusion|References|Related Work|Background|Methodology|Experiments?|Results?|Discussion|Evaluation)/;

function isHeading(text: string): boolean {
  const t = text.trim();
  return t.length < 120 && HEADING_RE.test(t);
}

function sanitizeUnicode(s: string): string {
  return s
    .replace(/\u0000/g, "")
    .replace(
      /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,
      ""
    );
}

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

function splitOversized(text: string, maxLen: number): string[] {
  if (text.length <= maxLen) return [text];
  const parts: string[] = [];
  let start = 0;
  while (start < text.length) {
    let end = Math.min(start + maxLen, text.length);
    if (end < text.length) {
      const sentenceEnd = text.lastIndexOf(". ", end);
      const spaceEnd = text.lastIndexOf(" ", end);
      if (sentenceEnd > start + maxLen * 0.5) {
        end = sentenceEnd + 1;
      } else if (spaceEnd > start + maxLen * 0.5) {
        end = spaceEnd;
      }
    }
    parts.push(text.slice(start, end).trim());
    start = end;
  }
  return parts.filter((p) => p.length > 0);
}

export function chunkText(text: string): TextChunk[] {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter((p) => p.length > 30)
    .flatMap((p) => splitOversized(p, CHUNK_CHARS));

  const chunks: TextChunk[] = [];
  let buffer = "";
  let currentSection = "Document";
  let chunkIndex = 0;

  const flush = () => {
    const content = sanitizeUnicode(buffer).trim();
    if (content.length < 60) return;
    chunks.push({
      content,
      chunkIndex: chunkIndex++,
      sectionTitle: sanitizeUnicode(currentSection),
      pageNumber: null,
      tokenCount: estimateTokens(content),
    });
    // carry overlap into next chunk
    buffer = sanitizeUnicode(content.slice(-OVERLAP_CHARS));
  };

  for (const para of paragraphs) {
    if (isHeading(para)) {
      currentSection = para.trim();
    }

    if (buffer.length + para.length > CHUNK_CHARS) {
      flush();
    }
    buffer += (buffer ? "\n\n" : "") + para;
  }

  flush();
  return chunks;
}
