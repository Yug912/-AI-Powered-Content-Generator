import { generateAndPersist } from "@/app/api/ai/_generate";
import { blogSchema } from "@/lib/validators";
import { aiPrompts } from "@/services/ai";

export async function POST(request: Request) {
  const input = blogSchema.parse(await request.json());
  const { prompt, system } = aiPrompts.blog(input);
  return generateAndPersist("blog", prompt, system);
}
