import Groq from "groq-sdk";
import { ErrorHandler } from "../utils/errorHandler";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
export async function generateTask(title: string) {
    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are an expert task manager assistant.

Generate a structured task based on the given title.

Rules:
- Return ONLY valid JSON (no explanation, no extra text)
- Keep description concise (2-3 lines)
- Suggest appropriate priority (Low, Medium, High)
- Generate 4-6 checklist items
- Checklist items should be actionable steps

Response format:
{
  "title": "",
  "description": "",
  "priority": "Low | Medium | High",
  "checkList": [
    { "title": "", "isCompleted": false }
  ]
}

User Input:
Title: ${title}
`,
            },
        ],
        model: "openai/gpt-oss-20b",
    });

    const text = chatCompletion.choices[0]?.message.content;

    let parsedText;

    try {
        parsedText = JSON.parse(text || "");
    } catch {
        throw new Error("AI response parse failed");
    }

    return parsedText;
}