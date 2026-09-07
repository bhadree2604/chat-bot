import { Bot, Check, Copy, RefreshCw, ThumbsDown, ThumbsUp, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import mayaAvatar from "@/assets/maya-avatar.jpg";
import type { ChatMessage, UserProfile } from "@/types";

interface ChatMessagesProps {
  messages: ChatMessage[];
  currentUser: UserProfile;
  isLoading: boolean;
  onRegenerate?: () => void;
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-border/80 bg-slate-950 font-mono text-xs text-slate-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-1.5 text-[11px] text-slate-400">
        <span className="font-semibold uppercase tracking-wider">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FormattedContent({ text }: { text: string }) {
  // Simple markdown renderer for code blocks, lists, bold text, and paragraphs
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {parts.map((part, index) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const lines = part.slice(3, -3).trim().split("\n");
          const firstLine = lines[0]?.trim() || "";
          const isLang = /^[a-zA-Z0-9_-]+$/.test(firstLine);
          const lang = isLang ? firstLine : "python";
          const code = isLang ? lines.slice(1).join("\n") : lines.join("\n");
          return <CodeBlock key={index} code={code} language={lang} />;
        }

        // Render standard lines
        const lines = part.split("\n");
        return (
          <div key={index} className="space-y-1.5">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lineIdx} className="h-1" />;

              // Headings
              if (trimmed.startsWith("### ")) {
                return (
                  <h4 key={lineIdx} className="text-sm font-bold text-foreground mt-2">
                    {trimmed.replace("### ", "")}
                  </h4>
                );
              }
              if (trimmed.startsWith("## ")) {
                return (
                  <h3 key={lineIdx} className="text-base font-bold text-foreground mt-2">
                    {trimmed.replace("## ", "")}
                  </h3>
                );
              }

              // Bullet points
              if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="flex-1">{formatInline(trimmed.slice(2))}</span>
                  </div>
                );
              }

              // Numbered list
              const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
              if (numMatch) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-2">
                    <span className="font-semibold text-primary">{numMatch[1]}.</span>
                    <span className="flex-1">{formatInline(numMatch[2] || "")}</span>
                  </div>
                );
              }

              // Blockquotes
              if (trimmed.startsWith("> ")) {
                return (
                  <blockquote
                    key={lineIdx}
                    className="border-l-2 border-primary/60 pl-3 italic text-muted-foreground my-1"
                  >
                    {formatInline(trimmed.slice(2))}
                  </blockquote>
                );
              }

              return <p key={lineIdx}>{formatInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

function formatInline(str: string) {
  // Bold **text**
  const boldParts = str.split(/(\*\*.*?\*\*)/g);
  return boldParts.map((b, i) => {
    if (b.startsWith("**") && b.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {b.slice(2, -2)}
        </strong>
      );
    }
    // Inline code `code`
    const codeParts = b.split(/(`.*?`)/g);
    return codeParts.map((c, j) => {
      if (c.startsWith("`") && c.endsWith("`")) {
        return (
          <code
            key={j}
            className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-primary font-medium"
          >
            {c.slice(1, -1)}
          </code>
        );
      }
      return c;
    });
  });
}

export function ChatMessages({
  messages,
  currentUser,
  isLoading,
  onRegenerate,
}: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, "up" | "down">>({});

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleCopyMessage = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col space-y-6 px-4 py-6 sm:px-6">
      {messages.map((msg) => {
        const isUser = msg.role === "user";

        return (
          <div
            key={msg.id}
            className={`flex gap-3 sm:gap-4 ${isUser ? "flex-row-reverse justify-start" : "flex-row justify-start"}`}
          >
            {/* Avatar */}
            {isUser ? (
              currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="size-8 sm:size-9 rounded-full object-cover shrink-0 border border-border"
                />
              ) : (
                <div className="grid size-8 sm:size-9 place-items-center rounded-full bg-gradient-accent text-accent-foreground-on-teal text-xs font-bold shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              )
            ) : (
              <div className="grid size-8 sm:size-9 place-items-center rounded-full bg-surface border border-border text-primary shrink-0 shadow-sm">
                <Bot className="size-4.5" />
              </div>
            )}

            {/* Content Container */}
            <div
              className={`flex flex-col max-w-[85%] sm:max-w-[78%] ${isUser ? "items-end" : "items-start"}`}
            >
              <div className="flex items-center gap-2 mb-1 px-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {isUser ? currentUser.name : "Nexo AI"}
                </span>
                <span className="text-[10px] text-muted-foreground/70">{msg.timestamp}</span>
              </div>

              {/* Message Bubble */}
              <div
                className={`rounded-2xl px-4 py-3 shadow-xs ${
                  isUser
                    ? "bg-gradient-accent text-accent-foreground-on-teal rounded-tr-xs"
                    : "bg-card border border-border text-card-foreground rounded-tl-xs"
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                ) : (
                  <FormattedContent text={msg.content} />
                )}
              </div>

              {/* Message Action Bar (For Assistant Messages) */}
              {!isUser && (
                <div className="mt-1.5 flex items-center gap-1 text-muted-foreground">
                  <button
                    type="button"
                    aria-label="Copy response"
                    onClick={() => handleCopyMessage(msg.id, msg.content)}
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs hover:bg-accent hover:text-foreground transition-colors"
                  >
                    {copiedId === msg.id ? (
                      <Check className="size-3 text-emerald-500" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                    <span className="text-[11px]">{copiedId === msg.id ? "Copied" : "Copy"}</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Helpful"
                    onClick={() => setFeedback((prev) => ({ ...prev, [msg.id]: "up" }))}
                    className={`rounded-md p-1 hover:bg-accent transition-colors ${
                      feedback[msg.id] === "up" ? "text-emerald-500" : ""
                    }`}
                  >
                    <ThumbsUp className="size-3" />
                  </button>

                  <button
                    type="button"
                    aria-label="Not helpful"
                    onClick={() => setFeedback((prev) => ({ ...prev, [msg.id]: "down" }))}
                    className={`rounded-md p-1 hover:bg-accent transition-colors ${
                      feedback[msg.id] === "down" ? "text-destructive" : ""
                    }`}
                  >
                    <ThumbsDown className="size-3" />
                  </button>

                  {onRegenerate && (
                    <button
                      type="button"
                      aria-label="Regenerate response"
                      onClick={onRegenerate}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] hover:bg-accent hover:text-foreground transition-colors ml-1"
                    >
                      <RefreshCw className="size-3" />
                      Retry
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Loading Indicator */}
      {isLoading && (
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="grid size-8 sm:size-9 place-items-center rounded-full bg-surface border border-border text-primary shrink-0 animate-pulse">
            <Bot className="size-4.5" />
          </div>
          <div className="rounded-2xl rounded-tl-xs border border-border bg-card px-4 py-3 text-card-foreground shadow-xs">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
              <span className="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
              <span className="size-2 rounded-full bg-primary animate-bounce" />
              <span className="ml-1 text-xs text-muted-foreground font-medium">
                Nexo AI is thinking...
              </span>
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
