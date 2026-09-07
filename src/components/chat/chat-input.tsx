import { ArrowUp, Code2, ImageIcon, Loader2, Mic, Paperclip, Smile, Sparkles } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  onOpenPython?: () => void;
}

export function ChatInput({
  onSendMessage,
  isLoading = false,
  placeholder = "Write your message or ask Nexo AI...",
  onOpenPython,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;

    let finalMessage = trimmed;
    if (attachedFile) {
      finalMessage = `[Attached: ${attachedFile}]\n\n${trimmed}`;
      setAttachedFile(null);
    }

    onSendMessage(finalMessage);
    setValue("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleAttachDummy = (type: "file" | "image") => {
    const filename = type === "file" ? "data_analysis.py" : "system_architecture.png";
    setAttachedFile(filename);
  };

  const handleSpeechSimulation = () => {
    setValue((prev) =>
      prev
        ? prev + " Can you explain how this works in Python?"
        : "Explain how this AI chatbot works in Python",
    );
  };

  const handleQuickPrompt = (prompt: string) => {
    setValue(prompt);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-border bg-background px-4 py-3 sm:px-6 sm:py-4">
      {/* Quick Pills above input */}
      <div className="mx-auto mb-2 flex max-w-3xl items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
        <span className="text-muted-foreground font-medium shrink-0 flex items-center gap-1">
          <Sparkles className="size-3 text-primary" />
          Quick:
        </span>
        <button
          type="button"
          onClick={() => handleQuickPrompt("Show me the complete Python code for an AI chatbot")}
          className="rounded-full border border-border bg-surface px-2.5 py-1 text-muted-foreground hover:border-primary/40 hover:text-foreground shrink-0 transition-colors"
        >
          🐍 Python Chatbot Code
        </button>
        <button
          type="button"
          onClick={() => handleQuickPrompt("How do I add user login authentication in Python?")}
          className="rounded-full border border-border bg-surface px-2.5 py-1 text-muted-foreground hover:border-primary/40 hover:text-foreground shrink-0 transition-colors"
        >
          🔐 Python User Login
        </button>
        <button
          type="button"
          onClick={() => handleQuickPrompt("Explain Gemini 3.8 Flash model capabilities")}
          className="rounded-full border border-border bg-surface px-2.5 py-1 text-muted-foreground hover:border-primary/40 hover:text-foreground shrink-0 transition-colors"
        >
          ⚡ Gemini 3.8 Flash
        </button>
        {onOpenPython && (
          <button
            type="button"
            onClick={onOpenPython}
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 shrink-0 transition-colors inline-flex items-center gap-1"
          >
            <Code2 className="size-3" />
            View Python Version
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-2.5 shadow-xs focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all"
      >
        {/* Attached file chip */}
        {attachedFile && (
          <div className="mb-2 flex items-center gap-2 rounded-lg bg-surface px-2.5 py-1 text-xs text-foreground border border-border w-fit">
            <Paperclip className="size-3 text-primary" />
            <span className="font-mono">{attachedFile}</span>
            <button
              type="button"
              onClick={() => setAttachedFile(null)}
              className="text-muted-foreground hover:text-destructive text-[11px] ml-1"
            >
              ×
            </button>
          </div>
        )}

        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <textarea
          ref={textareaRef}
          id="chat-message"
          rows={2}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-2 py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground max-h-40"
        />

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/50">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Attach file"
              onClick={() => handleAttachDummy("file")}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              title="Attach Python file"
            >
              <Paperclip className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Add image"
              onClick={() => handleAttachDummy("image")}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              title="Add Image"
            >
              <ImageIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Voice input"
              onClick={handleSpeechSimulation}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              title="Voice Prompt"
            >
              <Mic className="size-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] text-muted-foreground/80">
              Press{" "}
              <kbd className="rounded border border-border bg-muted px-1 font-mono text-[10px]">
                Enter
              </kbd>{" "}
              to send
            </span>
            <button
              type="submit"
              disabled={!value.trim() || isLoading}
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-accent text-accent-foreground-on-teal transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ArrowUp className="size-4" />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
