import OpenAI from "openai";

const GEMINI_BASE_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai/";

const useGemini = Boolean(process.env.GEMINI_API_KEY);

const MODEL = useGemini
  ? (process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite")
  : (process.env.OPENAI_MODEL ?? "gpt-4o");

const EMBEDDING_MODEL = useGemini
  ? (process.env.GEMINI_EMBEDDING_MODEL ?? "gemini-embedding-001")
  : (process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small");

const EMBEDDING_DIMS = 1536;

let _client: OpenAI | null = null;

export function getOpenAI(): OpenAI {
  if (!_client) {
    if (process.env.GEMINI_API_KEY) {
      _client = new OpenAI({
        apiKey: process.env.GEMINI_API_KEY,
        baseURL: GEMINI_BASE_URL,
      });
    } else if (process.env.OPENAI_API_KEY) {
      _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    } else {
      throw new Error("GEMINI_API_KEY (or OPENAI_API_KEY) is not set");
    }
  }
  return _client;
}

export async function embed(text: string): Promise<number[]> {
  const ai = getOpenAI();
  const res = await ai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text.replace(/\n/g, " "),
    dimensions: EMBEDDING_DIMS,
  });
  return res.data[0].embedding;
}

export async function embedBatch(texts: string[]): Promise<number[][]> {
  const ai = getOpenAI();
  const res = await ai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: texts.map((t) => t.replace(/\n/g, " ")),
    dimensions: EMBEDDING_DIMS,
  });
  return res.data.map((d) => d.embedding);
}

export { MODEL, EMBEDDING_MODEL, EMBEDDING_DIMS };
