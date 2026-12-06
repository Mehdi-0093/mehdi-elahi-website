"use client";

import * as React from "react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { BotBadge } from "./BotIcon";
import type { ChatMessage as ChatMessageType, Source } from "./types";

function generateId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getOrCreateSessionId(): string {
  const KEY = "mehdi_chat_session";
  if (typeof window === "undefined") return generateId();
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = generateId();
    localStorage.setItem(KEY, id);
  }
  return id;
}

interface Props {
  apiUrl?: string;
  className?: string;
  compact?: boolean;
}

export function ChatInterface({ apiUrl = "/api/chat", className = "", compact = false }: Props) {
  const [messages, setMessages] = React.useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);
  const sessionId = React.useRef<string>("");

  React.useEffect(() => {
    sessionId.current = getOrCreateSessionId();
  }, []);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    const userMsg: ChatMessageType = { id: generateId(), role: "user", content: text };
    const assistantId = generateId();

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "", isStreaming: true },
    ]);
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => m.content)
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId: sessionId.current,
          history,
          pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let pendingSources: Source[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (raw === "[DONE]") continue;

          let event: Record<string, unknown>;
          try {
            event = JSON.parse(raw);
          } catch {
            continue;
          }

          if (event.type === "sources") {
            pendingSources = event.sources as Source[];
          } else if (event.type === "delta") {
            const delta = event.content as string;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: m.content + delta, sources: pendingSources }
                  : m
              )
            );
          } else if (event.type === "tool_call") {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, toolCall: event.tool as string }
                  : m
              )
            );
          } else if (event.type === "done") {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, isStreaming: false, toolCall: undefined }
                  : m
              )
            );
          } else if (event.type === "error") {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: event.error as string, isStreaming: false }
                  : m
              )
            );
          }
        }
      }
    } catch (err) {
      console.error("[chat]", err);
      setMessages((prev) =>
        prev.map((m) =>
          m.role === "assistant" && m.isStreaming
            ? { ...m, content: "Sorry, something went wrong. Please try again.", isStreaming: false }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className={`flex h-full flex-col ${className}`}>
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <div className={`flex h-full flex-col items-center justify-center text-center ${compact ? "px-4 py-3" : "px-6"}`}>
            <BotBadge
              size={compact ? 42 : 56}
              className={`${compact ? "mb-2.5" : "mb-4"} drop-shadow-[0_4px_14px_rgba(56,189,248,0.45)]`}
            />
            <h2
              className={`font-serif font-bold text-[var(--ink)] ${
                compact ? "text-[15px]" : "text-lg"
              }`}
            >
              MehdiBot <span className="font-normal text-[#94a3b8]">|</span> Ask Me Anything
            </h2>
            <p className={`mt-1 text-[var(--muted)] ${compact ? "text-xs" : "text-sm"}`}>
              Choose a topic below or ask me anything:
            </p>
            <div className={`w-full max-w-md grid gap-2 text-left ${compact ? "mt-3.5" : "mt-5"}`}>
              {TOPICS.map((topic, idx) => (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => send(topic.prompt)}
                  className={`group flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--border)] bg-white text-left transition-colors hover:border-[var(--navy)] hover:bg-[var(--surface-soft)] ${
                    compact ? "px-3 py-2" : "px-4 py-3"
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[11px] font-semibold text-[var(--navy)] group-hover:bg-[var(--navy)] group-hover:text-white transition-colors">
                    {idx + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={`block font-medium text-[#1e293b] group-hover:text-[var(--navy)] ${compact ? "text-xs" : "text-sm"}`}>
                      {topic.label}
                    </span>
                    <span className={`block text-[var(--muted)] ${compact ? "text-[11px]" : "text-xs mt-0.5"}`}>
                      {topic.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 p-4">
            {messages.map((m) => (
              <ChatMessage key={m.id} message={m} />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="shrink-0 border-t border-[var(--border)] p-3">
        <ChatInput onSend={send} disabled={isLoading} />
        <p className="mt-1.5 text-center text-[10px] text-[var(--subtle)]">
          Powered by RAG · Answers grounded in Dr. Elahi&apos;s published research
        </p>
      </div>
    </div>
  );
}

const TOPICS = [
  {
    label: "Research",
    description: "Papers, hardware security, GPU/DRAM security & formal verification",
    prompt: "Tell me about Mehdi's research, publications, and key hardware security projects.",
  },
  {
    label: "My Role as HPC Engineer & Server Administrator",
    description: "NVIDIA H100 GPU cluster, SLURM, Docker/Singularity & Linux servers",
    prompt: "Tell me about Mehdi's role as an HPC Engineer and Server Administrator.",
  },
  {
    label: "Hobbies",
    description: "Personal interests outside of research & engineering",
    prompt: "What are Mehdi's hobbies and personal interests?",
  },
];
