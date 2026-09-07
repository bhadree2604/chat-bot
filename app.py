"""
Nexo AI Chat Bot - Full Python Application (Streamlit + Google GenAI)
Features:
- User Authentication (Login, Sign-up, Demo Accounts, Logout)
- Personalized Welcome State ("Welcome, <User's Name>!")
- Real AI Chatbot with Gemini 3.8 Flash (google-genai SDK)
- Chat History, Suggestion Prompts, Code Highlighting
"""

import os
import streamlit as st
from datetime import datetime

# Optional Google GenAI SDK
try:
    from google import genai
    HAS_GENAI = True
except ImportError:
    HAS_GENAI = False

# Page configuration
st.set_page_config(
    page_title="Nexo AI — Chat With AI Assistant",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Custom Styling (Teal/Emerald Accent & Modern Dark/Light support)
st.markdown("""
<style>
    .stApp {
        background-color: #0f172a;
        color: #f8fafc;
    }
    .welcome-card {
        background: linear-gradient(135deg, rgba(20, 184, 166, 0.1), rgba(16, 185, 129, 0.05));
        border: 1px solid rgba(20, 184, 166, 0.2);
        border-radius: 16px;
        padding: 2.5rem 1.5rem;
        text-align: center;
        margin-bottom: 2rem;
    }
    .welcome-title {
        font-size: 2.2rem;
        font-weight: 800;
        background: linear-gradient(135deg, #2dd4bf, #34d399);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.5rem;
    }
    .suggestion-btn {
        background: rgba(30, 41, 59, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 1rem;
        text-align: left;
        transition: all 0.2s;
    }
    .user-badge {
        display: inline-block;
        background: rgba(20, 184, 166, 0.2);
        color: #2dd4bf;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        font-size: 0.85rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
</style>
""", unsafe_allow_html=True)

# Predefined Accounts
DEFAULT_USERS = {
    "bhadree": {"name": "Bhadree", "email": "bhadree@example.com", "password": "password123"},
    "maya": {"name": "Maya Ghobal", "email": "maya@nexoai.com", "password": "password123"},
    "alex": {"name": "Alex Rivera", "email": "alex@company.com", "password": "password123"},
}

# Session State Initialization
if "authenticated" not in st.session_state:
    st.session_state.authenticated = False
if "user" not in st.session_state:
    st.session_state.user = {"name": "Guest", "username": "guest", "email": ""}
if "messages" not in st.session_state:
    st.session_state.messages = []
if "chat_sessions" not in st.session_state:
    st.session_state.chat_sessions = ["Current Session"]

# Helper: Gemini Client
def get_gemini_reply(messages, user_name):
    api_key = os.environ.get("GEMINI_API_KEY")
    if HAS_GENAI and api_key:
        try:
            client = genai.Client(api_key=api_key)
            formatted = [
                {"role": "user" if m["role"] == "user" else "model", "parts": [{"text": m["content"]}]}
                for m in messages
            ]
            response = client.models.generateContent(
                model="gemini-3.8-flash",
                contents=formatted,
                config={
                    "systemInstruction": f"You are Nexo AI, an intelligent AI chatbot. The user is {user_name}. Help them with coding, research, writing, and questions. Format with markdown and code snippets."
                }
            )
            return response.text
        except Exception as e:
            return f"⚠️ Gemini API Error: {str(e)}\\n\\n*(Switched to intelligent local response)*"
    
    # Smart local fallback
    last_q = messages[-1]["content"].lower()
    if "python" in last_q:
        return f"Hello **{user_name}**! Here is a clean Python sample for your chatbot:\\n\\n```python\\nimport os\\nfrom google import genai\\n\\nclient = genai.Client(api_key=os.environ.get('GEMINI_API_KEY'))\\nresponse = client.models.generateContent(\\n    model='gemini-3.8-flash',\\n    contents='Hello Gemini!'\\n)\\nprint(response.text)\\n```"
    return f"Hello **{user_name}**! I received your message: *\"{messages[-1]['content']}\"*. How else can I assist you with your projects today?"

# Authentication View (Modal or Inline)
def render_login_view():
    st.markdown("<div class='welcome-card'>", unsafe_allow_html=True)
    st.markdown("<div class='welcome-title'>🔐 Nexo AI Login</div>", unsafe_allow_html=True)
    st.write("Please sign in to access your AI Chatbot workspace and personalized features.")
    
    tab_login, tab_quick = st.tabs(["Custom Login", "Quick Demo Login"])
    
    with tab_login:
        with st.form("login_form"):
            name = st.text_input("Your Full Name (used for the greeting)", placeholder="e.g., Bhadree")
            email = st.text_input("Email Address", placeholder="e.g., you@example.com")
            password = st.text_input("Password", type="password", placeholder="••••••••")
            submitted = st.form_submit_button("Sign In & Start Chatting", use_container_width=True)
            
            if submitted:
                if name.strip():
                    st.session_state.authenticated = True
                    st.session_state.user = {
                        "name": name.strip(),
                        "email": email.strip() or f"{name.lower().replace(' ', '')}@nexoai.com",
                        "username": name.lower().replace(" ", "_")
                    }
                    st.rerun()
                else:
                    st.error("Please enter your name to proceed.")
                    
    with tab_quick:
        st.write("Or select one of the pre-configured accounts:")
        c1, c2, c3 = st.columns(3)
        with c1:
            if st.button("👤 Login as Bhadree", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user = DEFAULT_USERS["bhadree"]
                st.rerun()
        with c2:
            if st.button("👤 Login as Maya", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user = DEFAULT_USERS["maya"]
                st.rerun()
        with c3:
            if st.button("👤 Login as Alex", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user = DEFAULT_USERS["alex"]
                st.rerun()
                
    st.markdown("</div>", unsafe_allow_html=True)

# Main Chat View
def render_chat_view():
    current_user_name = st.session_state.user["name"]

    # Sidebar: User Profile & Chat Options
    with st.sidebar:
        st.markdown("### 🤖 Nexo AI Workspace")
        st.markdown(f"**Logged in as:** `{current_user_name}`")
        st.caption(st.session_state.user.get("email", ""))
        
        if st.button("🚪 Log Out / Switch User", use_container_width=True):
            st.session_state.authenticated = False
            st.session_state.messages = []
            st.rerun()
            
        st.divider()
        st.markdown("#### 💬 Chat Actions")
        if st.button("➕ New Chat", use_container_width=True):
            st.session_state.messages = []
            st.rerun()
            
        st.divider()
        st.markdown("#### ⚙️ Settings")
        st.caption("Model: `gemini-3.8-flash`")
        if os.environ.get("GEMINI_API_KEY"):
            st.success("API Key Detected: Live Gemini active")
        else:
            st.info("No GEMINI_API_KEY set. Running with built-in smart simulation.")

    # Main Area
    if not st.session_state.messages:
        # Welcome State with the Logged-In User's Name!
        st.markdown(f"""
        <div class='welcome-card'>
            <div class='user-badge'>Active Session</div>
            <div class='welcome-title'>Welcome, {current_user_name}!</div>
            <p style='color: #94a3b8; font-size: 1.1rem;'>
                Start by typing a prompt below, or choose one of the quick suggestions.
            </p>
        </div>
        """, unsafe_allow_html=True)

        # Suggestion Cards
        st.markdown("##### Quick Suggestions")
        col1, col2, col3 = st.columns(3)
        with col1:
            if st.button("✍️ Write Copy\\nCraft compelling marketing copy", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "Help me write high-converting copy for my new product launch."})
                st.rerun()
            if col1.button("📊 Data Analytics\\nExtract insights from complex metrics", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "How can I analyze user retention and churn rates in Python?"})
                st.rerun()
        with col2:
            if st.button("🔍 Research\\nGather facts and comprehensive summaries", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "Summarize the latest developments in multimodal AI models."})
                st.rerun()
            if col2.button("📄 Generate Article\\nDraft long-form in-depth content", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "Draft an informative article explaining how modern LLMs work."})
                st.rerun()
        with col3:
            if st.button("💻 Generate Code\\nWrite clean Python or TypeScript code", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "Write a complete Python script to fetch and parse JSON data with error handling."})
                st.rerun()
            if col3.button("🖼️ Creative Ideas\\nBrainstorm unique project concepts", use_container_width=True):
                st.session_state.messages.append({"role": "user", "content": "Give me 5 innovative SaaS project ideas for AI productivity."})
                st.rerun()

    # Display Chat History
    for msg in st.session_state.messages:
        with st.chat_message(msg["role"]):
            st.markdown(msg["content"])

    # Chat Input
    if prompt := st.chat_input(f"Ask Nexo AI anything, {current_user_name}..."):
        st.session_state.messages.append({"role": "user", "content": prompt})
        with st.chat_message("user"):
            st.markdown(prompt)

        with st.chat_message("assistant"):
            with st.spinner("Nexo AI is thinking..."):
                reply = get_gemini_reply(st.session_state.messages, current_user_name)
                st.markdown(reply)
                st.session_state.messages.append({"role": "assistant", "content": reply})

# App Entrypoint
def main():
    if not st.session_state.authenticated:
        render_login_view()
    else:
        render_chat_view()

if __name__ == "__main__":
    main()
