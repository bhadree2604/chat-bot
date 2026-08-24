import { HelpCircle, Menu, MoreHorizontal, Plus, Share2 } from "lucide-react";

import mayaAvatar from "@/assets/maya-avatar.jpg";
import { ThemeToggle } from "./theme-toggle";

function IconButton({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {children}
    </button>
  );
}

export function ChatHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3 sm:flex sm:justify-between sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onOpenMenu}
          className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent md:hidden"
        >
          <Menu className="size-5" />
        </button>
        <h1 className="truncate text-base font-semibold sm:text-lg">Chat With AI</h1>
        <img
          src={mayaAvatar}
          alt="Maya Ghobal"
          loading="lazy"
          width={512}
          height={512}
          className="ml-1 size-7 shrink-0 rounded-full object-cover md:hidden"
        />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-gradient-accent px-2.5 text-sm font-medium text-accent-foreground-on-teal transition-opacity hover:opacity-90 sm:px-4"
        >
          <Plus className="size-4" />
          <span className="hidden sm:inline">New</span>
        </button>
        <ThemeToggle />
        <span className="hidden sm:inline-flex">
          <IconButton label="Help">
            <HelpCircle className="size-4" />
          </IconButton>
        </span>
        <IconButton label="Share">
          <Share2 className="size-4" />
        </IconButton>
        <IconButton label="More options">
          <MoreHorizontal className="size-4" />
        </IconButton>
      </div>
    </header>
  );
}
