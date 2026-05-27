import Groq from "groq-sdk";
import { NextRequest } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { bullet, role, company } = await req.json();

    if (!bullet || bullet.trim() === "") {
      return Response.json(
        { error: "Bullet text is required" },
        { status: 400 }
      );
    }

    const context = role && company ? `Job role: ${role} at ${company}.` : "";

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      max_tokens: 200,
      messages: [
        {
          role: "user",
          content: `You are a professional CV writer. Improve this CV bullet point to be more impactful using strong action verbs, specific details, and quantified results where possible. ${context}

Bullet point: "${bullet}"

Return ONLY the improved bullet point text, no explanation, no quotes, nothing else.`,
        },
      ],
    });

    const improved = completion.choices[0].message.content?.trim();
    return Response.json({ improved });
  } catch (error: unknown) {
    console.error("Groq error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
