"use client";

import { useCallback, useMemo, useState } from "react";
import { Copy, Save, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MarkdownEditor } from "@/components/markdown-editor";
import { ExportButtons } from "@/components/export-buttons";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import type { AiCategory } from "@/types";

const modes: { id: AiCategory; label: string; description: string }[] = [
  { id: "blog", label: "Blog Generator", description: "Create long-form markdown articles." },
  { id: "email", label: "Email Generator", description: "Write professional emails." },
  { id: "explain", label: "Code Explainer", description: "Explain code with complexity notes." },
  { id: "custom", label: "Custom Prompt", description: "Ask anything and save the answer." }
];

const templates = [
  "Write a practical guide for beginners",
  "Turn these notes into an executive summary",
  "Create a concise launch announcement",
  "Improve clarity and structure"
];

export function WriterClient() {
  const [mode, setMode] = useState<AiCategory>("blog");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [fields, setFields] = useState({
    topic: "",
    tone: "Professional",
    length: "medium",
    audience: "startup founders",
    recipient: "",
    purpose: "",
    language: "typescript",
    code: "",
    prompt: ""
  });

  const title = useMemo(() => {
    if (mode === "blog") return fields.topic || "Generated Blog";
    if (mode === "email") return fields.purpose || "Generated Email";
    if (mode === "explain") return `${fields.language} Explanation`;
    return "Custom Response";
  }, [fields, mode]);

  function updateField(key: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  const generate = useCallback(async () => {
    setLoading(true);
    setContent("");
    try {
      const payload =
        mode === "blog"
          ? { topic: fields.topic, tone: fields.tone, length: fields.length, audience: fields.audience }
          : mode === "email"
            ? { recipient: fields.recipient, purpose: fields.purpose, tone: fields.tone }
            : mode === "explain"
              ? { language: fields.language, code: fields.code }
              : { prompt: fields.prompt };

      const response = await fetch(`/api/ai/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Generation failed");
      setContent(data.response);
      toast.success("Generated and added to history");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }, [fields, mode]);

  useKeyboardShortcut("Enter", () => {
    if (!loading) void generate();
  });

  async function saveDocument() {
    if (!content.trim()) return toast.error("Generate content first");
    const response = await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, folder: mode })
    });
    if (!response.ok) return toast.error("Could not save document");
    toast.success("Saved document");
  }

  async function copyContent() {
    await navigator.clipboard.writeText(content);
    toast.success("Copied");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">AI Writer</h1>
        <p className="text-muted-foreground">Generate polished content and save it into your document library.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[24rem_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Generation mode</CardTitle>
            <CardDescription>Choose a workflow and fill the inputs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              {modes.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id)}
                  className={`rounded-md border p-3 text-left transition-colors ${
                    mode === item.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent"
                  }`}
                >
                  <div className="font-medium">{item.label}</div>
                  <div className={`text-xs ${mode === item.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {item.description}
                  </div>
                </button>
              ))}
            </div>

            {mode === "blog" && (
              <div className="space-y-3">
                <Input placeholder="Topic" value={fields.topic} onChange={(event) => updateField("topic", event.target.value)} />
                <Input placeholder="Tone" value={fields.tone} onChange={(event) => updateField("tone", event.target.value)} />
                <Select value={fields.length} onChange={(event) => updateField("length", event.target.value)}>
                  <option value="short">Short</option>
                  <option value="medium">Medium</option>
                  <option value="long">Long</option>
                </Select>
                <Input placeholder="Target audience" value={fields.audience} onChange={(event) => updateField("audience", event.target.value)} />
              </div>
            )}

            {mode === "email" && (
              <div className="space-y-3">
                <Input placeholder="Recipient" value={fields.recipient} onChange={(event) => updateField("recipient", event.target.value)} />
                <Textarea placeholder="Purpose" value={fields.purpose} onChange={(event) => updateField("purpose", event.target.value)} />
                <Input placeholder="Tone" value={fields.tone} onChange={(event) => updateField("tone", event.target.value)} />
              </div>
            )}

            {mode === "explain" && (
              <div className="space-y-3">
                <Input placeholder="Programming language" value={fields.language} onChange={(event) => updateField("language", event.target.value)} />
                <Textarea className="min-h-56 font-mono" placeholder="Paste code" value={fields.code} onChange={(event) => updateField("code", event.target.value)} />
              </div>
            )}

            {mode === "custom" && (
              <div className="space-y-3">
                <Textarea placeholder="Ask anything..." value={fields.prompt} onChange={(event) => updateField("prompt", event.target.value)} />
                <div className="flex flex-wrap gap-2">
                  {templates.map((template) => (
                    <Button key={template} type="button" size="sm" variant="outline" onClick={() => updateField("prompt", template)}>
                      {template}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <Button className="w-full" onClick={generate} disabled={loading}>
              <Sparkles className="h-4 w-4" />
              {loading ? "Generating..." : "Generate"}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div>
                <CardTitle>Output</CardTitle>
                <CardDescription>Markdown formatted response with export controls.</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={copyContent} disabled={!content}>
                  <Copy className="h-4 w-4" /> Copy
                </Button>
                <Button variant="outline" size="sm" onClick={saveDocument} disabled={!content}>
                  <Save className="h-4 w-4" /> Save
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading && <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full w-2/3 animate-pulse bg-primary" /></div>}
              <MarkdownEditor value={content} onChange={setContent} />
              {content && <ExportButtons title={title} content={content} />}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
