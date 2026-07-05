import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { apiError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { estimateTokens } from "@/lib/utils";
import { customPromptSchema } from "@/lib/validators";
import { Prompt } from "@/models/Prompt";
import { aiPrompts, getAiProvider } from "@/services/ai";

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = customPromptSchema.parse(await request.json());
    const { prompt, system } = aiPrompts.custom(input);
    const response = await getAiProvider().generate({ prompt, system });
    const tokensUsed = estimateTokens(prompt + " " + response);

    await connectDB();
    await Prompt.create({ userId: user.id, prompt, response, category: "custom", tokensUsed });
    return NextResponse.json({ response, tokensUsed });
  } catch (error) {
    return apiError(error, "AI generation failed");
  }
}
