import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required")
});

export const blogSchema = z.object({
  topic: z.string().min(3),
  tone: z.string().min(2),
  length: z.enum(["short", "medium", "long"]),
  audience: z.string().min(2)
});

export const emailSchema = z.object({
  recipient: z.string().min(2),
  purpose: z.string().min(3),
  tone: z.string().min(2)
});

export const explainSchema = z.object({
  language: z.string().min(1),
  code: z.string().min(5)
});

export const customPromptSchema = z.object({
  prompt: z.string().min(3)
});

export const documentSchema = z.object({
  title: z.string().min(1).max(120),
  content: z.string().min(1),
  folder: z.string().min(1).max(80).default("General"),
  favorite: z.boolean().optional()
});
