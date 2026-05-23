import OpenAI from "openai";

export class AIService {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateResponse(
    userMessage: string,
    conversationHistory: any[],
    aiSettings: any
  ): Promise<string | null> {
    try {
      const systemPrompt = aiSettings?.systemPrompt ||
        `You are a helpful business assistant. Be professional, concise, and friendly.
        Help customers with their inquiries, qualify leads, and schedule appointments.
        If you cannot handle a request, politely say you'll connect them with a human agent.`;

      const messages: any[] = [{ role: "system", content: systemPrompt }];

      // Add conversation history
      for (const msg of conversationHistory.slice(-10)) {
        if (msg.from === "CONTACT") {
          messages.push({ role: "user", content: msg.content });
        } else if (msg.from === "AI" || msg.from === "AGENT") {
          messages.push({ role: "assistant", content: msg.content });
        }
      }

      // Add current message if not already in history
      const lastMsg = conversationHistory[conversationHistory.length - 1];
      if (!lastMsg || lastMsg.content !== userMessage || lastMsg.from !== "CONTACT") {
        messages.push({ role: "user", content: userMessage });
      }

      const response = await this.client.chat.completions.create({
        model: aiSettings?.model || "gpt-4",
        messages,
        temperature: aiSettings?.temperature || 0.7,
        max_tokens: aiSettings?.maxTokens || 500,
      });

      return response.choices[0]?.message?.content || null;
    } catch (err: any) {
      console.error("AI service error:", err.message);
      return null;
    }
  }

  async qualifyLead(
    conversationText: string,
    qualificationQuestions: string[]
  ): Promise<{
    isQualified: boolean;
    score: number;
    summary: string;
    nextAction: string;
  }> {
    try {
      const prompt = `Analyze this WhatsApp conversation and qualify the lead:

Conversation:
${conversationText}

Qualification Questions Answered:
${qualificationQuestions.join("\n")}

Respond in JSON format:
{
  "isQualified": boolean,
  "score": number (0-100),
  "summary": "brief summary of the lead",
  "nextAction": "recommended next action"
}`;

      const response = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
        max_tokens: 300,
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content;
      return content ? JSON.parse(content) : { isQualified: false, score: 0, summary: "", nextAction: "" };
    } catch (err) {
      console.error("Lead qualification error:", err);
      return { isQualified: false, score: 0, summary: "Error during qualification", nextAction: "Manual review required" };
    }
  }

  async detectSentiment(text: string): Promise<"positive" | "negative" | "neutral"> {
    try {
      const response = await this.client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: 'Detect sentiment. Reply with only: "positive", "negative", or "neutral".',
          },
          { role: "user", content: text },
        ],
        temperature: 0,
        max_tokens: 10,
      });

      const sentiment = response.choices[0]?.message?.content?.trim().toLowerCase();
      if (sentiment === "positive" || sentiment === "negative" || sentiment === "neutral") {
        return sentiment;
      }
      return "neutral";
    } catch {
      return "neutral";
    }
  }

  async shouldEscalate(conversationText: string): Promise<boolean> {
    try {
      const response = await this.client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are analyzing a customer service conversation.
            Determine if a human agent should take over.
            Escalate if: customer is frustrated, complex technical issue, complaint, legal matter, or explicit request for human.
            Reply with only: "true" or "false"`,
          },
          { role: "user", content: conversationText },
        ],
        temperature: 0,
        max_tokens: 5,
      });

      return response.choices[0]?.message?.content?.trim() === "true";
    } catch {
      return false;
    }
  }
}
