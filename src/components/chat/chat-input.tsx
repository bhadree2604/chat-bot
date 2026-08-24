import { ArrowUp, ImageIcon, Mic, Paperclip, Smile } from "lucide-react";
import { useState } from "react";

function SmallIcon({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {children}
    </button>
  );
}

export function ChatInput() {
  const [value, setValue] = useState("");

  return (
    <div className="border-t border-border bg-background px-4 py-3 sm:px-6 sm:py-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setValue("");
        }}
        className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-2 focus-within:border-primary/40"
      >
        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <textarea
          id="chat-message"
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Write your message..."
          className="w-full resize-none bg-transparent px-2 py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <SmallIcon label="Attach file">
              <Paperclip className="size-4" />
            </SmallIcon>
            <SmallIcon label="Add image">
              <ImageIcon className="size-4" />
            </SmallIcon>
            <SmallIcon label="Voice input">
              <Mic className="size-4" />
            </SmallIcon>
          </div>
          <div className="flex items-center gap-1">
            <SmallIcon label="Emoji">
              <Smile className="size-4" />
            </SmallIcon>
            <button
              type="submit"
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-accent text-accent-foreground-on-teal transition-opacity hover:opacity-90"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
