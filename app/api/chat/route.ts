import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT } from "@/lib/prompt";
import { findWebsiteKnowledgeAnswer, normalizeUserQuery } from "@/lib/chatbot-knowledge";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
let invalidGeminiApiKey: string | null = null;

const GREETING_PATTERN =
  /^(hi+|hy+|hey+|hello+|helo+|hlo+|hlw+|hii+|hola|greetings|good\s*(morning|afternoon|evening|day)|namaste)(\s+(there|team|bot|assistant|techomax|how are you|how r u|what'?s up))?[\s!.,?]*$/i;

function getGreetingReply(): string {
  const description = SITE_DESCRIPTION.replace(/^Techomax Solution\s+partners\s+/i, "We partner ");
  return (
    `Hello! Welcome to ${SITE_NAME}. ${description}\n\n` +
    `How can I help you today? If you have questions about our services, solutions, open jobs, or technical support, feel free to ask!`
  );
}

function streamTextResponse(text: string): Response {
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    const lastMessage = String(messages[messages.length - 1]?.content ?? "").trim();
    if (!lastMessage) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    // Ensure greetings (including typo greetings like "hlw", "gd mrng", "helo team") return the welcome message
    const normalizedForGreeting = normalizeUserQuery(lastMessage);
    if (GREETING_PATTERN.test(lastMessage) || GREETING_PATTERN.test(normalizedForGreeting)) {
      return streamTextResponse(getGreetingReply());
    }

    const currentKey = process.env.GEMINI_API_KEY || "";
    if (!currentKey || invalidGeminiApiKey === currentKey) {
      return streamTextResponse(findWebsiteKnowledgeAnswer(lastMessage));
    }

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: SYSTEM_PROMPT,
      });

      const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const chat = model.startChat({ history });
      const result = await chat.sendMessageStream(lastMessage);

      const stream = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of result.stream) {
              const chunkText = chunk.text();
              if (chunkText) {
                controller.enqueue(new TextEncoder().encode(chunkText));
              }
            }
          } catch (err) {
            console.error("Stream error, falling back to website KB:", err);
            controller.enqueue(new TextEncoder().encode(findWebsiteKnowledgeAnswer(lastMessage)));
          } finally {
            controller.close();
          }
        },
      });

      return new Response(stream, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    } catch (geminiError: unknown) {
      const errMsg = geminiError instanceof Error ? geminiError.message : String(geminiError);
      if (errMsg.includes("API_KEY_INVALID") || errMsg.includes("API key not valid")) {
        invalidGeminiApiKey = currentKey;
      }
      console.error("Gemini request failed, falling back to website KB:", geminiError);
      return streamTextResponse(findWebsiteKnowledgeAnswer(lastMessage));
    }
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response." },
      { status: 500 }
    );
  }
}
