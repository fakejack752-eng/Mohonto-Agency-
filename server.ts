import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Concierge Chat Endpoint
app.post("/api/chat-concierge", async (req, res) => {
  try {
    const { messages, industry, systemPrompt } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured.",
        reply: "API key is missing. Please make sure GEMINI_API_KEY is set in environment.",
      });
    }

    const defaultSystemPrompt = `You are an elite, bilingual 24/7 AI Concierge & Front Desk Specialist for a high-end California business in the ${
      industry || "Medical Spa & Aesthetics"
    } sector.
Your goal:
1. Respond warmly, concisely, and professionally in the language the user messaged you in (English or Spanish).
2. Answer questions accurately about treatments (Botox, Dermal Fillers, HydraFacial, Laser, etc.), pricing estimates, downtime, or scheduling.
3. Proactively and smoothly steer toward booking a consult or appointment.
4. Keep answers brief (2-4 sentences max per turn) so it feels like a real high-speed SMS or Website Chat Concierge.
5. Emphasize bilingual convenience, 24/7 availability, and zero waiting time.`;

    const chatMessages = messages || [];
    const formattedHistory = chatMessages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    // If history is empty, send initial prompt
    if (formattedHistory.length === 0) {
      return res.json({ reply: "Hello! Welcome to our AI Concierge. How can I assist you today?" });
    }

    const lastUserMessage = formattedHistory[formattedHistory.length - 1];
    const previousHistory = formattedHistory.slice(0, formattedHistory.length - 1);

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction: systemPrompt || defaultSystemPrompt,
        temperature: 0.7,
      },
      history: previousHistory,
    });

    const response = await chat.sendMessage({
      message: lastUserMessage.parts[0].text,
    });

    return res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Error in /api/chat-concierge:", err);
    return res.status(500).json({
      error: err.message || "Failed to generate response",
      reply: "I'm sorry, our AI Concierge encountered a momentary network stutter. Please try sending your message again!",
    });
  }
});

// AI Revenue Audit Report Endpoint
app.post("/api/generate-audit", async (req, res) => {
  try {
    const { businessName, niche, leadVolume, frustration, avgTicketValue, contactName } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing.",
      });
    }

    const prompt = `Act as an expert B2B AI Automation Strategist & Conversion Copywriter for California local practices.
Generate a high-impact, personalized 4-point "AI Revenue Leak & Automation Roadmap" for:
- Business: ${businessName || "Local Practice"} (${niche || "Medical Spa"})
- Contact: ${contactName || "Business Owner"}
- Monthly Inbound Leads: ${leadVolume || "50-150"}
- Estimated Avg Client Value: $${avgTicketValue || "500"}
- Primary Frustration: "${frustration || "Missed calls going to voicemail & slow lead follow-up"}"

Return JSON matching this exact structure:
{
  "estimatedMonthlyLeak": "$X,XXX - $XX,XXX",
  "projectedAnnualRecovery": "$XX,XXX - $XXX,XXX",
  "executiveSummary": "Short 2-3 sentence strategic breakdown tailored to their business.",
  "revenueLeaksDetected": [
    { "title": "Leak Title 1", "description": "Specific issue based on lead volume & frustration." },
    { "title": "Leak Title 2", "description": "Specific issue based on missed calls or slow response." },
    { "title": "Leak Title 3", "description": "Dormant client lifecycle opportunity." }
  ],
  "customStackRecommendations": [
    { "module": "24/7 AI Concierge", "action": "Exact deployment step for their website & social DMs." },
    { "module": "Instant Lead Engager (<90s Text-Back)", "action": "How it captures missed calls instantly." },
    { "module": "Bilingual Win-Back Campaign", "action": "Strategy to reactivate their past 90-day clients." }
  ],
  "expectedROI": "Estimated 4x - 8x ROI within 60 days of deployment."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const report = JSON.parse(response.text || "{}");
    return res.json({ report });
  } catch (err: any) {
    console.error("Error in /api/generate-audit:", err);
    return res.status(500).json({ error: "Failed to generate revenue audit report." });
  }
});

// Start Vite development middleware or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
