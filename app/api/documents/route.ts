import { apiError, ok } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { documentSchema } from "@/lib/validators";
import { Document } from "@/models/Document";

export async function GET(request: Request) {
  try {
    const user = await requireUser();
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") ?? "";
    const folder = searchParams.get("folder");
    const query = {
      userId: user.id,
      ...(folder && folder !== "all" ? { folder } : {}),
      ...(search
        ? { $or: [{ title: { $regex: search, $options: "i" } }, { content: { $regex: search, $options: "i" } }] }
        : {})
    };

    const documents = await Document.find(query).sort({ updatedAt: -1 }).lean();
    return ok({
      documents: documents.map((doc) => ({
        id: doc._id.toString(),
        title: doc.title,
        content: doc.content,
        folder: doc.folder,
        favorite: doc.favorite,
        updatedAt: doc.updatedAt.toISOString()
      }))
    });
  } catch (error) {
    return apiError(error, "Could not load documents");
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = documentSchema.parse(await request.json());
    await connectDB();
    const document = await Document.create({ ...body, userId: user.id });
    return ok({
      document: {
        id: document._id.toString(),
        title: document.title,
        content: document.content,
        folder: document.folder,
        favorite: document.favorite,
        updatedAt: document.updatedAt.toISOString()
      }
    });
  } catch (error) {
    return apiError(error, "Could not save document");
  }
}
