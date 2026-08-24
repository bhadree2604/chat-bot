import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { Sidebar } from "@/components/chat/sidebar";
import { WelcomeState } from "@/components/chat/welcome-state";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexo AI — Chat With AI Assistant" },
      {
        name: "description",
        content:
          "Nexo AI is an AI chat workspace for writing copy, generating images, researching topics, analyzing data, and producing code.",
      },
      { property: "og:title", content: "Nexo AI — Chat With AI Assistant" },
      {
        property: "og:description",
        content:
          "Start with a task and let Nexo AI write copy, generate visuals, research, analyze data, and produce code.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatHome,
});

function ChatHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Tablet: icon-only rail */}
      <div className="hidden md:block lg:hidden">
        <Sidebar collapsed />
      </div>
      {/* Desktop: full sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-foreground/40"
          />
          <div className="absolute inset-y-0 left-0">
            <Sidebar onClose={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader onOpenMenu={() => setMenuOpen(true)} />
        <div className="flex flex-1 flex-col overflow-y-auto">
          <WelcomeState />
        </div>
        <ChatInput />
      </main>
    </div>
  );
}
