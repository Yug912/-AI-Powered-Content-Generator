import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { apiError, ok } from "@/lib/api";
import { setAuthCookie, signAuthToken } from "@/lib/auth";
import { signupSchema } from "@/lib/validators";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const body = signupSchema.parse(await request.json());
    await connectDB();

    const existing = await User.findOne({ email: body.email });
    if (existing) return ok({ error: "Email is already registered" }, { status: 409 });

    const password = await bcrypt.hash(body.password, 12);
    const user = await User.create({ ...body, password });
    const token = signAuthToken({ userId: user._id.toString(), email: user.email });
    await setAuthCookie(token);

    return ok({
      user: { id: user._id.toString(), name: user.name, email: user.email }
    });
  } catch (error) {
    return apiError(error, "Could not create account");
  }
}
