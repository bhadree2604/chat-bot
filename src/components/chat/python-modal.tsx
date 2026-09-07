import { Check, Copy, Download, FileCode2, Terminal, X } from "lucide-react";
import { useState } from "react";

interface PythonModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
}

const PYTHON_CODE = `"""
Nexo AI Chat Bot - Standalone Python Version (Streamlit + Google GenAI)
Run locally:
  pip install -r requirements.txt
  streamlit run app.py
"""

import os
import streamlit as st

try:
    from google import genai
    HAS_GENAI = True
except ImportError:
    HAS_GENAI = False

st.set_page_config(page_title="Nexo AI Chatbot", page_icon="🤖", layout="wide")

# User Authentication State
if "authenticated" not in st.session_state:
    st.session_state.authenticated = False
if "user_name" not in st.session_state:
    st.session_state.user_name = "User"
if "messages" not in st.session_state:
    st.session_state.messages = []

# Login Screen
if not st.session_state.authenticated:
    st.title("🔐 Nexo AI — Login")
    name_input = st.text_input("Enter your Name:", value="Bhadree")
    password = st.text_input("Password:", type="password", value="password123")
    if st.button("Sign In & Start Chat"):
        st.session_state.authenticated = True
        st.session_state.user_name = name_input
        st.rerun()
    st.stop()

# Main Chat View
current_user = st.session_state.user_name

st.sidebar.title("🤖 Nexo AI")
st.sidebar.write(f"Logged in as: **{current_user}**")
if st.sidebar.button("Log Out"):
    st.session_state.authenticated = False
    st.session_state.messages = []
    st.rerun()

if st.sidebar.button("➕ New Chat"):
    st.session_state.messages = []
    st.rerun()

# Welcome State displaying Logged In User's Name
if not st.session_state.messages:
    st.markdown(f"## 👋 Welcome, {current_user}!")
    st.write("Start by typing a prompt below, or click a quick suggestion.")
    
    col1, col2, col3 = st.columns(3)
    with col1:
        if st.button("✍️ Write Copy"):
            st.session_state.messages.append({"role": "user", "content": "Help me write high-converting copy for a product launch."})
            st.rerun()
    with col2:
        if st.button("🔍 Research Topic"):
            st.session_state.messages.append({"role": "user", "content": "Explain quantum computing fundamentals clearly."})
            st.rerun()
    with col3:
        if st.button("💻 Python Code"):
            st.session_state.messages.append({"role": "user", "content": "Write a Python script for automated web data scraping."})
            st.rerun()

# Display Messages
for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        st.markdown(msg["content"])

# Chat Input
if prompt := st.chat_input(f"Ask Nexo AI anything, {current_user}..."):
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        api_key = os.environ.get("GEMINI_API_KEY")
        if HAS_GENAI and api_key:
            client = genai.Client(api_key=api_key)
            formatted = [{"role": "user" if m["role"] == "user" else "model", "parts": [{"text": m["content"]}]} for m in st.session_state.messages]
            response = client.models.generateContent(
                model="gemini-3.8-flash",
                contents=formatted,
                config={"systemInstruction": f"You are Nexo AI. User is {current_user}."}
            )
            reply = response.text
        else:
            reply = f"Hello {current_user}! (Simulated AI) I received your query: '{prompt}'. To use live Gemini, export GEMINI_API_KEY."
        
        st.markdown(reply)
        st.session_state.messages.append({"role": "assistant", "content": reply})
`;

const REQUIREMENTS_TXT = `google-genai>=1.0.0
streamlit>=1.39.0
python-dotenv>=1.0.0
`;

export function PythonModal({ isOpen, onClose, userName }: PythonModalProps) {
  const [activeTab, setActiveTab] = useState<"app" | "req">("app");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentCode = activeTab === "app" ? PYTHON_CODE : REQUIREMENTS_TXT;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = activeTab === "app" ? "app.py" : "requirements.txt";
    const blob = new Blob([currentCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />

      {/* Modal Box */}
      <div className="relative flex h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FileCode2 className="size-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-card-foreground">
                Full Python Application
              </h2>
              <p className="text-xs text-muted-foreground">
                Standalone Python + Streamlit + Google GenAI version ready to run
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

        {/* Tab & Action Bar */}
        <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("app")}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                activeTab === "app"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              app.py (Full App)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("req")}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                activeTab === "req"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              requirements.txt
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors"
            >
              {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
              {copied ? "Copied!" : "Copy Code"}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-accent px-2.5 py-1 text-xs font-medium text-accent-foreground-on-teal shadow-sm hover:opacity-90 transition-opacity"
            >
              <Download className="size-3" />
              Download {activeTab === "app" ? "app.py" : "requirements.txt"}
            </button>
          </div>
        </div>

        {/* Instructions banner */}
        <div className="flex items-center gap-2 bg-emerald-500/10 px-5 py-2 text-xs text-emerald-800 dark:text-emerald-300 border-b border-emerald-500/20">
          <Terminal className="size-3.5 shrink-0" />
          <span>
            <strong>How to run locally:</strong>{" "}
            <code className="bg-background/60 px-1 py-0.5 rounded">
              pip install -r requirements.txt
            </code>{" "}
            followed by{" "}
            <code className="bg-background/60 px-1 py-0.5 rounded">streamlit run app.py</code>
          </span>
        </div>

        {/* Code View */}
        <div className="flex-1 overflow-auto p-4 bg-slate-950 font-mono text-xs text-slate-100">
          <pre className="whitespace-pre">{currentCode}</pre>
        </div>
      </div>
    </div>
  );
}
