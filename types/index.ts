export type AiCategory = "blog" | "email" | "explain" | "custom";

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
};

export type PromptRecord = {
  id: string;
  prompt: string;
  response: string;
  category: AiCategory;
  tokensUsed: number;
  favorite: boolean;
  createdAt: string;
};

export type DocumentRecordDto = {
  id: string;
  title: string;
  content: string;
  folder: string;
  favorite: boolean;
  updatedAt: string;
};
