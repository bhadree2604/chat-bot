import { Check, LogIn, LogOut, Sparkles, User, X } from "lucide-react";
import { useState } from "react";

import mayaAvatar from "@/assets/maya-avatar.jpg";
import type { UserProfile } from "@/types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
}

const PRESET_ACCOUNTS: UserProfile[] = [
  {
    id: "bhadree",
    name: "Bhadree",
    email: "bhadree@example.com",
    role: "Developer & Creator",
  },
  {
    id: "maya",
    name: "Maya Ghobal",
    email: "maya@nexoai.com",
    avatarUrl: mayaAvatar,
    role: "Product Designer",
  },
  {
    id: "alex",
    name: "Alex Rivera",
    email: "alex@nexoai.com",
    role: "AI Research Lead",
  },
];

export function AuthModal({ isOpen, onClose, currentUser, onLogin, onLogout }: AuthModalProps) {
  const [customName, setCustomName] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [customPassword, setCustomPassword] = useState("");

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newUser: UserProfile = {
      id: "custom-" + Date.now(),
      name: customName.trim(),
      email:
        customEmail.trim() || `${customName.trim().toLowerCase().replace(/\s+/g, "")}@example.com`,
      role: "Member",
    };
    onLogin(newUser);
    onClose();
  };

  const handleSelectPreset = (account: UserProfile) => {
    onLogin(account);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-accent text-accent-foreground-on-teal">
              <User className="size-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-card-foreground">User Login & Account</h2>
              <p className="text-xs text-muted-foreground">
                Sign in to personalize your AI workspace
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Current User Status Banner */}
        <div className="my-4 rounded-xl border border-border/80 bg-surface p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="size-10 rounded-full object-cover border border-border"
                />
              ) : (
                <div className="grid size-10 place-items-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-foreground">{currentUser.name}</span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                    Active
                  </span>
                </div>
                <span className="block text-xs text-muted-foreground">{currentUser.email}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut className="size-3" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Quick One-Click Switcher */}
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Quick Select Account
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PRESET_ACCOUNTS.map((account) => {
              const isSelected = currentUser.name.toLowerCase() === account.name.toLowerCase();
              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => handleSelectPreset(account)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card hover:bg-accent hover:text-foreground text-card-foreground"
                  }`}
                >
                  <div className="relative">
                    {account.avatarUrl ? (
                      <img
                        src={account.avatarUrl}
                        alt={account.name}
                        className="size-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="grid size-8 place-items-center rounded-full bg-secondary text-xs font-semibold">
                        {account.name.charAt(0)}
                      </div>
                    )}
                    {isSelected && (
                      <span className="absolute -bottom-1 -right-1 grid size-3.5 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">
                        <Check className="size-2.5" />
                      </span>
                    )}
                  </div>
                  <span className="truncate text-xs font-medium w-full">{account.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Or Custom Login Form */}
        <form onSubmit={handleCustomSubmit} className="space-y-3 pt-2 border-t border-border">
          <span className="text-xs font-medium text-muted-foreground block">
            Or Login with Your Own Name:
          </span>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Your Full Name *</label>
            <input
              type="text"
              required
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="e.g., Bhadree"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs text-muted-foreground mb-1">
              Email Address (optional)
            </label>
            <input
              type="email"
              value={customEmail}
              onChange={(e) => setCustomEmail(e.target.value)}
              placeholder="e.g., bhadree@example.com"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs text-muted-foreground mb-1">Password</label>
            <input
              type="password"
              value={customPassword}
              onChange={(e) => setCustomPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-accent py-2.5 text-sm font-medium text-accent-foreground-on-teal shadow-md transition-opacity hover:opacity-90"
          >
            <LogIn className="size-4" />
            Login as &quot;{customName.trim() || "User"}&quot;
          </button>
        </form>
      </div>
    </div>
  );
}
