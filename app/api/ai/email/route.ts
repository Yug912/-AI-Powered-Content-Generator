import { generateAndPersist } from "@/app/api/ai/_generate";
import { emailSchema } from "@/lib/validators";
import { aiPrompts } from "@/services/ai";

export async function POST(request: Request) {
  const input = emailSchema.parse(await request.json());
  const { prompt, system } = aiPrompts.email(input);
  return generateAndPersist("email", prompt, system);
}
