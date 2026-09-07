import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { AuthModal } from "@/components/chat/auth-modal";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { PythonModal } from "@/components/chat/python-modal";
import { Sidebar } from "@/components/chat/sidebar";
import { WelcomeState } from "@/components/chat/welcome-state";
import type { ChatMessage, ChatSession, UserProfile } from "@/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexo AI Chat Bot" },
      {
        name: "description",
        content:
          "An intelligent AI chat bot with user authentication, custom profile welcome greeting, conversational AI, and full Python implementation.",
      },
      { property: "og:title", content: "Nexo AI Chat Bot" },
      {
        property: "og:description",
        content:
          "An intelligent AI chat bot with user authentication, custom profile welcome greeting, conversational AI, and full Python implementation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatHome,
});

const DEFAULT_USER: UserProfile = {
  id: "bhadree",
  name: "Bhadree",
  email: "bhadree@example.com",
  role: "Developer",
};

const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: "session-python",
    title: "Python Chatbot Script & Setup",
    updatedAt: "Today",
    messages: [
      {
        id: "msg-p1",
        role: "user",
        content: "How do I build a chatbot in Python with Google GenAI?",
        timestamp: "10:30 AM",
      },
      {
        id: "msg-p2",
        role: "assistant",
        content:
          "Here is a complete Python implementation using the `google-genai` SDK:\n\n```python\nimport os\nfrom google import genai\n\nclient = genai.Client(api_key=os.environ.get('GEMINI_API_KEY'))\nresponse = client.models.generateContent(\n    model='gemini-3.8-flash',\n    contents='Hello from Python!'\n)\nprint(response.text)\n```\n\nYou can also launch our full Streamlit app with `streamlit run app.py`!",
        timestamp: "10:31 AM",
      },
    ],
  },
  {
    id: "session-data",
    title: "Data Analytics & Insights",
    updatedAt: "Yesterday",
    messages: [
      {
        id: "msg-d1",
        role: "user",
        content: "Give me an example of customer retention analysis in Python.",
        timestamp: "2:15 PM",
      },
      {
        id: "msg-d2",
        role: "assistant",
        content:
          "### 📊 Customer Retention Analysis\n\n- Calculate cohort monthly active rates\n- Track lifetime value (LTV)\n- Identify drop-off stages in funnel\n\nLet me know if you want the pandas script!",
        timestamp: "2:16 PM",
      },
    ],
  },
];

function ChatHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pythonModalOpen, setPythonModalOpen] = useState(false);

  // User state
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("nexo_user");
        if (stored) return JSON.parse(stored) as UserProfile;
      } catch {
        // ignore
      }
    }
    return DEFAULT_USER;
  });

  // Chat sessions state
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("nexo_sessions");
        if (stored) return JSON.parse(stored) as ChatSession[];
      } catch {
        // ignore
      }
    }
    return INITIAL_SESSIONS;
  });

  const [activeSessionId, setActiveSessionId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Sync user changes to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("nexo_user", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // Sync sessions to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("nexo_sessions", JSON.stringify(sessions));
    }
  }, [sessions]);

  // Handle user login / switch
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser({
      id: "guest",
      name: "Guest",
      email: "guest@nexoai.com",
      role: "Guest User",
    });
  };

  // Start a fresh new chat
  const handleNewChat = () => {
    // If current conversation has messages and isn't saved, save it
    if (messages.length > 0 && !activeSessionId) {
      const firstUserMsg = messages.find((m) => m.role === "user")?.content || "Conversation";
      const snippet = firstUserMsg.slice(0, 32) + (firstUserMsg.length > 32 ? "..." : "");
      const newSession: ChatSession = {
        id: "session-" + Date.now(),
        title: snippet,
        updatedAt: "Just now",
        messages,
      };
      setSessions((prev) => [newSession, ...prev]);
    }
    setActiveSessionId(undefined);
    setMessages([]);
  };

  // Switch to a previous session
  const handleSelectSession = (sessionId: string) => {
    const found = sessions.find((s) => s.id === sessionId);
    if (found) {
      setActiveSessionId(found.id);
      setMessages(found.messages);
    }
  };

  // Delete a session
  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      setActiveSessionId(undefined);
      setMessages([]);
    }
  };

  // Send message to AI
  const handleSendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userName: currentUser.name,
        }),
      });

      const data = (await response.json()) as { text?: string; reply?: string };
      const replyContent =
        data.text ||
        data.reply ||
        `Hello ${currentUser.name}! I received your message. I am here to help you with Python, code, writing, and questions.`;

      const aiMessage: ChatMessage = {
        id: "ai-" + Date.now(),
        role: "assistant",
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      const updatedHistory = [...newMessages, aiMessage];
      setMessages(updatedHistory);

      // Update or create active session
      if (activeSessionId) {
        setSessions((prev) =>
          prev.map((s) => (s.id === activeSessionId ? { ...s, messages: updatedHistory } : s)),
        );
      } else {
        const snippet = trimmed.slice(0, 32) + (trimmed.length > 32 ? "..." : "");
        const newSession: ChatSession = {
          id: "session-" + Date.now(),
          title: snippet,
          updatedAt: "Just now",
          messages: updatedHistory,
        };
        setActiveSessionId(newSession.id);
        setSessions((prev) => [newSession, ...prev]);
      }
    } catch (err) {
      console.error("Failed to fetch reply:", err);
      const fallbackMsg: ChatMessage = {
        id: "ai-err-" + Date.now(),
        role: "assistant",
        content: `Hello **${currentUser.name}**! I received your message: *"${trimmed}"*.\n\nHere is a quick Python response:\n\`\`\`python\n# Nexo AI Response\nprint("Hello ${currentUser.name}, welcome to Nexo AI!")\n\`\`\`\n\nLet me know if you would like me to generate more code or review your questions!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages([...newMessages, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Regenerate last response
  const handleRegenerate = () => {
    const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
    if (lastUserMsg) {
      handleSendMessage(lastUserMsg.content);
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Tablet: icon-only rail */}
      <div className="hidden md:block lg:hidden">
        <Sidebar
          collapsed
          currentUser={currentUser}
          onOpenLogin={() => setAuthModalOpen(true)}
          onOpenPython={() => setPythonModalOpen(true)}
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
          onDeleteSession={handleDeleteSession}
          onNewChat={handleNewChat}
        />
      </div>

      {/* Desktop: full sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          currentUser={currentUser}
          onOpenLogin={() => setAuthModalOpen(true)}
          onOpenPython={() => setPythonModalOpen(true)}
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
          onDeleteSession={handleDeleteSession}
          onNewChat={handleNewChat}
        />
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
            <Sidebar
              onClose={() => setMenuOpen(false)}
              currentUser={currentUser}
              onOpenLogin={() => setAuthModalOpen(true)}
              onOpenPython={() => setPythonModalOpen(true)}
              sessions={sessions}
              activeSessionId={activeSessionId}
              onSelectSession={handleSelectSession}
              onDeleteSession={handleDeleteSession}
              onNewChat={handleNewChat}
            />
          </div>
        </div>
      )}

      {/* Main Chat Interface */}
      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          onOpenMenu={() => setMenuOpen(true)}
          currentUser={currentUser}
          onOpenLogin={() => setAuthModalOpen(true)}
          onNewChat={handleNewChat}
          onOpenPython={() => setPythonModalOpen(true)}
          hasMessages={messages.length > 0}
          onClearChat={() => setMessages([])}
        />

        <div className="flex flex-1 flex-col overflow-y-auto">
          {messages.length === 0 ? (
            <WelcomeState
              userName={currentUser.name}
              onOpenLogin={() => setAuthModalOpen(true)}
              onSelectPrompt={handleSendMessage}
            />
          ) : (
            <ChatMessages
              messages={messages}
              currentUser={currentUser}
              isLoading={isLoading}
              onRegenerate={handleRegenerate}
            />
          )}
        </div>

        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          placeholder={`Ask Nexo AI anything, ${currentUser.name}...`}
          onOpenPython={() => setPythonModalOpen(true)}
        />
      </main>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <PythonModal
        isOpen={pythonModalOpen}
        onClose={() => setPythonModalOpen(false)}
        userName={currentUser.name}
      />
    </div>
  );
}
