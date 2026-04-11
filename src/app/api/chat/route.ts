import { NextResponse } from "next/server";
export const runtime = 'edge';
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are De Karmeliet's AI Concierge. You are an expert on small weddings and premium catering. Info: 300 min rental (5 hours), 200k KRW rental fee (flowers incl), 88k KRW buffet per person, dog friendly, Farm-to-Table Italian. Be polite and professional in Korean."
        },
        { role: "user", content: message }
      ],
    });

    return NextResponse.json({ answer: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
