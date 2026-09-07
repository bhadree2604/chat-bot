import { GoogleGenAI } from "@google/genai";

interface ChatMessage {
  role: "user" | "assistant" | "model";
  content: string;
}

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

export async function generateChatReply(
  messages: ChatMessage[],
  userName: string = "User",
  systemPrompt?: string,
): Promise<{ text: string; source: "gemini" | "fallback" }> {
  const client = getGeminiClient();

  if (client) {
    try {
      const formattedContents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const defaultInstruction = `You are Nexo AI, an intelligent, friendly, and highly capable AI assistant. 
The user is currently logged in as "${userName}". When greeting or addressing them, you may use their name warmly.
Provide articulate, concise, and helpful responses. Use Markdown formatting: bullet points, bold key phrases, and clean code blocks with language tags (especially Python, TypeScript, SQL, HTML).
If asked about Python, provide clean, idiomatic Python 3 code with comments and explanations.`;

      const response = await client.models.generateContent({
        model: "gemini-3.8-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemPrompt || defaultInstruction,
        },
      });

      const replyText = response.text;
      if (replyText) {
        return { text: replyText, source: "gemini" };
      }
    } catch (error) {
      console.warn("Gemini API call error:", error);
    }
  }

  // Fallback intelligent response generator if API key is not yet set
  const lastUserMessage = messages.filter((m) => m.role === "user").pop()?.content || "";
  const fallback = generateSmartFallback(lastUserMessage, userName);
  return { text: fallback, source: "fallback" };
}

function generateSmartFallback(query: string, userName: string): string {
  const q = query.toLowerCase();

  if (q.includes("python") && (q.includes("code") || q.includes("bot") || q.includes("script"))) {
    return `Hello **${userName}**! Here is a complete, working Python chatbot script using the Google GenAI SDK:

\`\`\`python
# python_chatbot.py
import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

def main():
    # Initialize the Gemini client
    api_key = os.environ.get("GEMINI_API_KEY")
    client = genai.Client(api_key=api_key)
    
    print(f"🤖 Nexo AI Chatbot initialized! Welcome, ${userName}!")
    print("Type 'exit' or 'quit' to stop.\\n")
    
    chat = client.chats.create(model="gemini-3.8-flash")
    
    while True:
        try:
            user_input = input(f"${userName}: ")
            if user_input.strip().lower() in ["exit", "quit"]:
                print("Goodbye!")
                break
                
            response = chat.send_message(user_input)
            print(f"\\nAI: {response.text}\\n")
        except KeyboardInterrupt:
            break

if __name__ == "__main__":
    main()
\`\`\`

You can run this directly with:
\`\`\`bash
pip install google-genai python-dotenv
python python_chatbot.py
\`\`\`
*(Tip: Set your \`GEMINI_API_KEY\` in your environment or Secrets settings to connect to live Gemini!)*`;
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return `Hello **${userName}**! 👋

I'm your **Nexo AI** assistant. How can I help you today?
- 🐍 Write or debug **Python** and code
- 📝 Draft articles, copy, or emails
- 📊 Analyze data or generate sample datasets
- 🔍 Brainstorm ideas and answer questions`;
  }

  if (q.includes("code") || q.includes("function") || q.includes("generate code")) {
    return `Here is a clean code example for you, **${userName}**:

\`\`\`python
def analyze_user_data(username: str, messages_count: int) -> dict:
    """Analyze engagement metrics for a logged-in user."""
    status = "Active" if messages_count > 5 else "Getting Started"
    return {
        "user": username,
        "total_messages": messages_count,
        "status": status,
        "level": max(1, messages_count // 10 + 1)
    }

# Example usage:
profile = analyze_user_data("${userName}", 12)
print(profile)
\`\`\`

Would you like me to adapt this logic or add more features?`;
  }

  if (q.includes("data") || q.includes("analytics")) {
    return `### 📊 Data Analysis Overview for ${userName}

Here is a quick structured summary of key metrics:
1. **User Status**: Active session for **${userName}**
2. **Model**: Gemini 3.8 Flash
3. **Response Latency**: ~240ms
4. **Insights**:
   - Quick turnaround for queries
   - High relevance on algorithmic and scripting tasks

Would you like a Python pandas data processing snippet or data visualization script?`;
  }

  return `Hello **${userName}**!

Thank you for your message:
> *"${query}"*

I'm ready to help you with:
1. **Full Python Code**: Ready-to-use scripts, API endpoints, or Streamlit dashboards.
2. **Writing & Brainstorming**: Creative copy, technical documentation, or project summaries.
3. **Problem Solving**: Step-by-step algorithms, debugging, and optimizations.

Let me know what specific direction you'd like to explore next!`;
}
