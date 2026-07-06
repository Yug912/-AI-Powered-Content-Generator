"use client";

import { useState } from "react";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function MarkdownEditor({
  value,
  onChange
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [mode, setMode] = useState<"write" | "preview">("write");
  return (
    <div className="rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b p-3">
        <p className="text-sm font-medium">Markdown Editor</p>
        <div className="flex gap-2">
          <Button size="sm" variant={mode === "write" ? "default" : "outline"} onClick={() => setMode("write")}>
            Write
          </Button>
          <Button size="sm" variant={mode === "preview" ? "default" : "outline"} onClick={() => setMode("preview")}>
            Preview
          </Button>
        </div>
      </div>
      <div className="p-4">
        {mode === "write" ? (
          <Textarea className="min-h-[360px] font-mono" value={value} onChange={(event) => onChange(event.target.value)} />
        ) : (
          <MarkdownRenderer content={value} />
        )}
      </div>
    </div>
  );
}
