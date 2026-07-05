import { GeminiProvider } from "@/services/ai/gemini";
import type { AiProvider } from "@/services/ai/types";

export function getAiProvider(): AiProvider {
  return new GeminiProvider();
}

export const aiPrompts = {
  blog: (input: { topic: string; tone: string; length: string; audience: string }) => ({
    system:
      "You are a senior content strategist. Produce polished, useful, markdown-formatted content with clear headings and no filler.",
    prompt: `Write a ${input.length} blog article about "${input.topic}" for ${input.audience}. Tone: ${input.tone}. Include title, intro, useful sections, bullet lists where helpful, and a conclusion.`
  }),
  email: (input: { recipient: string; purpose: string; tone: string }) => ({
    system:
      "You write concise, professional emails. Return only the email with subject and body.",
    prompt: `Write an email to ${input.recipient}. Purpose: ${input.purpose}. Tone: ${input.tone}.`
  }),
  explain: (input: { language: string; code: string }) => ({
    system:
      "You are an expert software engineer. Explain code accurately and practically using markdown.",
    prompt: `Explain this ${input.language} code line by line. Include complexity analysis and improvement suggestions.\n\n\`\`\`${input.language}\n${input.code}\n\`\`\``
  }),
  custom: (input: { prompt: string }) => ({
    system:
      "You are a helpful AI writing assistant. Answer clearly with markdown where useful.",
    prompt: input.prompt
  })
};
