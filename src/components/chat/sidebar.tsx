import {
  ChevronDown,
  ChevronRight,
  FileText,
  FolderClosed,
  History,
  MessageCircle,
  MessageSquareHeart,
  Settings,
  Share2,
  UserPlus,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import mayaAvatar from "@/assets/maya-avatar.jpg";
import { cn } from "@/lib/utils";

type NavItem = { label: string; icon: LucideIcon; expandable?: boolean };

const mainNav: NavItem[] = [
  { label: "Chat with AI", icon: MessageCircle },
  { label: "Folders", icon: FolderClosed, expandable: true },
  { label: "Documents", icon: FileText },
  { label: "Shared with Me", icon: Share2 },
  { label: "History", icon: History },
];

const bottomNav: NavItem[] = [
  { label: "Feedback", icon: MessageSquareHeart },
  { label: "Invite People", icon: UserPlus },
  { label: "Settings", icon: Settings },
];

function NavRow({
  item,
  active,
  collapsed,
}: {
  item: NavItem;
  active?: boolean;
  collapsed?: boolean;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      title={item.label}
      className={cn(
        "flex w-full items-center gap-3 rounded-full px-3 py-2 text-sm transition-colors",
        collapsed && "justify-center px-0",
        active
          ? "bg-gradient-accent font-medium text-accent-foreground-on-teal"
          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      )}
    >
      <span
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-full",
          active && "bg-background/25",
        )}
      >
        <Icon className="size-4" />
      </span>
      {!collapsed && <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>}
      {!collapsed && item.expandable && (
        <ChevronRight className="size-4 shrink-0 opacity-60" />
      )}
    </button>
  );
}

export function Sidebar({
  collapsed = false,
  onClose,
}: {
  collapsed?: boolean;
  onClose?: () => void;
}) {
  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar",
        collapsed ? "w-[72px] px-2 py-4" : "w-[260px] px-3 py-4",
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-2",
          collapsed ? "justify-center" : "justify-between px-2",
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-6 shrink-0 rounded-lg bg-gradient-accent" />
          {!collapsed && (
            <span className="truncate text-sm font-semibold text-sidebar-foreground">
              Nexo AI
            </span>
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

      <nav className="flex flex-col gap-1">
        {mainNav.map((item, i) => (
          <NavRow key={item.label} item={item} active={i === 0} collapsed={collapsed} />
        ))}
      </nav>

      <div className="flex-1" />

      <nav className="flex flex-col gap-1">
        {bottomNav.map((item) => (
          <NavRow key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      <button
        type="button"
        aria-label="Account menu"
        className={cn(
          "mt-4 flex items-center gap-3 rounded-2xl border border-sidebar-border p-2 text-left transition-colors hover:bg-sidebar-accent",
          collapsed && "justify-center border-0 p-0",
        )}
      >
        <img
          src={mayaAvatar}
          alt="Maya Ghobal"
          loading="lazy"
          width={512}
          height={512}
          className="size-9 shrink-0 rounded-full object-cover"
        />
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-sidebar-foreground">
                Maya Ghobal
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                maya@nexoai.com
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </>
        )}
      </button>
    </aside>
  );
}
