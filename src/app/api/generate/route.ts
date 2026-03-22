import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { objectionType, productService, prospectPersona, competitiveContext } = await req.json();

    const prompt = `You are an expert sales objection handling coach. Generate 3 powerful objection handling response variations based on the following:

- Objection Type: ${objectionType}
- Product/Service: ${productService}
- Prospect Persona: ${prospectPersona}
- Competitive Context: ${competitiveContext}

For each variation, provide:
1. Empathy opener (acknowledge the concern genuinely)
2. Reframe (shift perspective on the objection)
3. Evidence (proof point, data, or social proof)
4. Close (redirect to next step)

Also include:
- Reverse objection techniques to turn the objection back
- Quick recovery phrases if the response isn't landing

Format the output as a well-structured markdown document with clear sections and numbered variations.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert sales coach specializing in objection handling. Create persuasive, empathetic responses that acknowledge concerns and redirect to value.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating objection handling responses:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate responses" },
      { status: 500 }
    );
  }
}
