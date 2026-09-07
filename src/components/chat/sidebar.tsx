import {
  ChevronDown,
  Code2,
  History,
  MessageCircle,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { ChatSession, UserProfile } from "@/types";

interface SidebarProps {
  collapsed?: boolean;
  onClose?: () => void;
  currentUser: UserProfile;
  onOpenLogin: () => void;
  onOpenPython: () => void;
  sessions: ChatSession[];
  activeSessionId?: string;
  onSelectSession: (id: string) => void;
  onDeleteSession: (id: string) => void;
  onNewChat: () => void;
}

export function Sidebar({
  collapsed = false,
  onClose,
  currentUser,
  onOpenLogin,
  onOpenPython,
  sessions,
  activeSessionId,
  onSelectSession,
  onDeleteSession,
  onNewChat,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar select-none",
        collapsed ? "w-[72px] px-2 py-4" : "w-[260px] px-3 py-4",
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          "mb-4 flex items-center gap-2",
          collapsed ? "justify-center" : "justify-between px-2",
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-accent text-accent-foreground-on-teal shadow-xs">
            <Sparkles className="size-4" />
          </span>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="truncate text-sm font-bold text-sidebar-foreground tracking-tight">
                Nexo AI
              </span>
              <span className="text-[10px] text-muted-foreground">Workspace</span>
            </div>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-sidebar-accent md:hidden"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* New Chat Action Button */}
      <div className="mb-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onClose?.();
          }}
          className={cn(
            "flex w-full items-center gap-2 rounded-xl bg-gradient-accent py-2 text-sm font-medium text-accent-foreground-on-teal shadow-xs transition-opacity hover:opacity-90",
            collapsed ? "justify-center px-0" : "px-3",
          )}
          title="Start a new chat"
        >
          <Plus className="size-4 shrink-0" />
          {!collapsed && <span>New Chat</span>}
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-col gap-1 mb-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onClose?.();
          }}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors bg-sidebar-accent text-sidebar-accent-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/20 text-primary">
            <MessageCircle className="size-4" />
          </span>
          {!collapsed && <span className="min-w-0 flex-1 truncate text-left">Active Chat</span>}
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenPython();
            onClose?.();
          }}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 font-medium",
            collapsed && "justify-center px-0",
          )}
          title="Python Code & Streamlit App"
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
            <Code2 className="size-4" />
          </span>
          {!collapsed && (
            <span className="min-w-0 flex-1 truncate text-left flex items-center justify-between">
              <span>Python Version</span>
              <span className="text-[10px] bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-700 dark:text-emerald-300">
                app.py
              </span>
            </span>
          )}
        </button>
      </nav>

      {/* Chat History Section */}
      {!collapsed && (
        <div className="flex-1 flex flex-col min-h-0 pt-2 border-t border-sidebar-border">
          <div className="flex items-center justify-between px-2 pb-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <History className="size-3" />
              Chat History
            </span>
            <span className="text-[10px] text-muted-foreground/80">{sessions.length}</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 pr-1">
            {sessions.length === 0 ? (
              <div className="px-2 py-4 text-center text-xs text-muted-foreground">
                No past chats yet. Start a conversation!
              </div>
            ) : (
              sessions.map((s) => {
                const isActive = s.id === activeSessionId;
                return (
                  <div
                    key={s.id}
                    className={cn(
                      "group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer",
                      isActive
                        ? "bg-sidebar-accent text-foreground font-medium"
                        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                    )}
                    onClick={() => {
                      onSelectSession(s.id);
                      onClose?.();
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <MessageSquare className="size-3.5 shrink-0 opacity-70" />
                      <span className="truncate">{s.title}</span>
                    </div>

                    <button
                      type="button"
                      aria-label="Delete chat"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSession(s.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive transition-opacity"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {collapsed && <div className="flex-1" />}

      {/* Bottom User Account Menu with Personalized User Name */}
      <button
        type="button"
        aria-label="Account menu"
        onClick={onOpenLogin}
        className={cn(
          "mt-3 flex items-center gap-2.5 rounded-2xl border border-sidebar-border p-2 text-left transition-all hover:bg-sidebar-accent hover:border-primary/40",
          collapsed && "justify-center border-0 p-0",
        )}
        title="Switch user or manage login"
      >
        {currentUser.avatarUrl ? (
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.name}
            className="size-8 shrink-0 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-accent text-accent-foreground-on-teal text-xs font-bold shadow-xs">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
        )}

        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-sidebar-foreground">
                {currentUser.name}
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {currentUser.email}
              </span>
            </span>
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          </>
        )}
      </button>
    </aside>
  );
}
