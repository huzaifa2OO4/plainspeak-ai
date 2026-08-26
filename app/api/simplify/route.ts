import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ""
);

export async function POST(req: Request) {
  try {
    const { documentText } = await req.json();

    if (!documentText || documentText.trim() === "") {
      return NextResponse.json(
        { error: "Text required." },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash",
    });

    const prompt = `
Simplify the following text for a 6th-grade reader.

Return ONLY valid JSON.
Do not use markdown.
Do not put the JSON inside \`\`\`json blocks.

Use exactly this structure:

{
  "summary": "A simple summary of the text",
  "keyPoints": [
    "Important point 1",
    "Important point 2",
    "Important point 3"
  ]
}

Text to simplify:
${documentText}
`;

    const result = await model.generateContent(prompt);

    let text = result.response.text();

    // Remove markdown code fences if Gemini happens to add them
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsedResult = JSON.parse(text);

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("Gemini API error:", error);

    return NextResponse.json(
      { error: "AI service unavailable." },
      { status: 500 }
    );
  }
}