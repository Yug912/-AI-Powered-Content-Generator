import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { apiError, ok } from "@/lib/api";
import { setAuthCookie, signAuthToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const body = loginSchema.parse(await request.json());
    await connectDB();

    const user = await User.findOne({ email: body.email }).select("+password");
    if (!user) return ok({ error: "Invalid email or password" }, { status: 401 });

    const valid = await bcrypt.compare(body.password, user.password);
    if (!valid) return ok({ error: "Invalid email or password" }, { status: 401 });

    const token = signAuthToken({ userId: user._id.toString(), email: user.email });
    await setAuthCookie(token);

    return ok({
      user: { id: user._id.toString(), name: user.name, email: user.email }
    });
  } catch (error) {
    return apiError(error, "Could not log in");
  }
}
