export type GenerateInput = {
  prompt: string;
  system?: string;
};

export type AiProvider = {
  generate(input: GenerateInput): Promise<string>;
  stream(input: GenerateInput): Promise<ReadableStream<Uint8Array>>;
};
