import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const documentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    folder: { type: String, default: "General", trim: true },
    favorite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export type DocumentRecord = InferSchemaType<typeof documentSchema> & { _id: mongoose.Types.ObjectId };

export const Document: Model<DocumentRecord> =
  mongoose.models.Document || mongoose.model<DocumentRecord>("Document", documentSchema);
