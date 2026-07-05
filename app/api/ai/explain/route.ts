import { generateAndPersist } from "@/app/api/ai/_generate";
import { explainSchema } from "@/lib/validators";
import { aiPrompts } from "@/services/ai";

export async function POST(request: Request) {
  const input = explainSchema.parse(await request.json());
  const { prompt, system } = aiPrompts.explain(input);
  return generateAndPersist("explain", prompt, system);
}
