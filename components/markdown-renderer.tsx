"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-body prose prose-sm max-w-none dark:prose-invert prose-headings:tracking-normal">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {content || "_Generated content will appear here._"}
      </ReactMarkdown>
    </div>
  );
}
