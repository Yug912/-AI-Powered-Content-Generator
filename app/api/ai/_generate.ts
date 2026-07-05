import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { apiError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { estimateTokens } from "@/lib/utils";
import { Prompt } from "@/models/Prompt";
import { getAiProvider } from "@/services/ai";
import type { AiCategory } from "@/types";

export async function generateAndPersist(category: AiCategory, prompt: string, system?: string) {
  try {
    const user = await requireUser();
    await connectDB();

    const response = await getAiProvider().generate({ prompt, system });
    const tokensUsed = estimateTokens(prompt + " " + response);
    await Prompt.create({
      userId: user.id,
      prompt,
      response,
      category,
      tokensUsed
    });

    return NextResponse.json({ response, tokensUsed });
  } catch (error) {
    return apiError(error, "AI generation failed");
  }
}
