import { apiError, ok } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { documentSchema } from "@/lib/validators";
import { Document } from "@/models/Document";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const body = documentSchema.partial().parse(await request.json());
    const { id } = await params;
    await connectDB();
    const document = await Document.findOneAndUpdate({ _id: id, userId: user.id }, body, {
      new: true
    }).lean();
    return ok({ document });
  } catch (error) {
    return apiError(error, "Could not update document");
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    await connectDB();
    await Document.deleteOne({ _id: id, userId: user.id });
    return ok({ success: true });
  } catch (error) {
    return apiError(error, "Could not delete document");
  }
}
