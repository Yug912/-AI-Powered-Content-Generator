import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const promptSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    prompt: { type: String, required: true },
    response: { type: String, required: true },
    category: {
      type: String,
      enum: ["blog", "email", "explain", "custom"],
      required: true,
      index: true
    },
    tokensUsed: { type: Number, default: 0 },
    favorite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export type PromptDocument = InferSchemaType<typeof promptSchema> & { _id: mongoose.Types.ObjectId };

export const Prompt: Model<PromptDocument> =
  mongoose.models.Prompt || mongoose.model<PromptDocument>("Prompt", promptSchema);
