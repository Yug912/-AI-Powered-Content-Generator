import type { AiProvider, GenerateInput } from "@/services/ai/types";

const encoder = new TextEncoder();

export class GeminiProvider implements AiProvider {
  private apiKey = process.env.GEMINI_API_KEY;
  private model = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";

  private get endpoint() {
    return `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;
  }

  private assertConfigured() {
    if (!this.apiKey) {
      throw new Error("GEMINI_API_KEY is required to generate content.");
    }
  }

  async generate(input: GenerateInput) {
    this.assertConfigured();

    const response = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: input.system ? { parts: [{ text: input.system }] } : undefined,
        contents: [{ role: "user", parts: [{ text: input.prompt }] }]
      })
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`Gemini request failed: ${details}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("");
    if (!text) throw new Error("Gemini returned an empty response.");
    return text;
  }

  async stream(input: GenerateInput) {
    const text = await this.generate(input);
    const words = text.match(/\S+\s*/g) ?? [text];

    return new ReadableStream<Uint8Array>({
      async start(controller) {
        for (const word of words) {
          controller.enqueue(encoder.encode(word));
          await new Promise((resolve) => setTimeout(resolve, 8));
        }
        controller.close();
      }
    });
  }
}
