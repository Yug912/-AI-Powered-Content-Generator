import { apiError, ok } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Prompt } from "@/models/Prompt";

export async function GET(request: Request) {
  try {
    const user = await requireUser();
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") ?? "";
    const category = searchParams.get("category");

    const query = {
      userId: user.id,
      ...(category && category !== "all" ? { category } : {}),
      ...(search
        ? { $or: [{ prompt: { $regex: search, $options: "i" } }, { response: { $regex: search, $options: "i" } }] }
        : {})
    };

    const items = await Prompt.find(query).sort({ createdAt: -1 }).limit(50).lean();
    return ok({
      items: items.map((item) => ({
        id: item._id.toString(),
        prompt: item.prompt,
        response: item.response,
        category: item.category,
        tokensUsed: item.tokensUsed,
        favorite: item.favorite,
        createdAt: item.createdAt.toISOString()
      }))
    });
  } catch (error) {
    return apiError(error, "Could not load history");
  }
}
