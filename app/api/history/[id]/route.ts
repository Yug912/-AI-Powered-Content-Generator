import { apiError, ok } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Prompt } from "@/models/Prompt";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const { id } = await params;
    await connectDB();
    await Prompt.updateOne({ _id: id, userId: user.id }, { $set: { favorite: Boolean(body.favorite) } });
    return ok({ success: true });
  } catch (error) {
    return apiError(error, "Could not update history item");
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    await connectDB();
    await Prompt.deleteOne({ _id: id, userId: user.id });
    return ok({ success: true });
  } catch (error) {
    return apiError(error, "Could not delete history item");
  }
}
