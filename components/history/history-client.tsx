"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, RefreshCcw, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { formatDate } from "@/lib/utils";
import type { AiCategory, PromptRecord } from "@/types";

export function HistoryClient() {
  const [items, setItems] = useState<PromptRecord[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AiCategory | "all">("all");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ search, category });
    const response = await fetch(`/api/history?${params.toString()}`);
    const data = await response.json();
    setItems(data.items ?? []);
    setLoading(false);
  }, [category, search]);

  useEffect(() => {
    const id = setTimeout(load, 250);
    return () => clearTimeout(id);
  }, [load]);

  async function remove(id: string) {
    await fetch(`/api/history/${id}`, { method: "DELETE" });
    setItems((current) => current.filter((item) => item.id !== id));
    toast.success("History item deleted");
  }

  async function favorite(item: PromptRecord) {
    await fetch(`/api/history/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: !item.favorite })
    });
    setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, favorite: !entry.favorite } : entry));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Prompt History</h1>
        <p className="text-muted-foreground">Search, filter, favorite, reuse, or delete past generations.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search history" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <Select className="sm:w-48" value={category} onChange={(event) => setCategory(event.target.value as AiCategory | "all")}>
          <option value="all">All categories</option>
          <option value="blog">Blog</option>
          <option value="email">Email</option>
          <option value="explain">Code explainer</option>
          <option value="custom">Custom</option>
        </Select>
      </div>

      {loading ? (
        <Card><CardContent className="p-8 text-sm text-muted-foreground">Loading history...</CardContent></Card>
      ) : items.length === 0 ? (
        <Card><CardContent className="grid min-h-48 place-items-center text-sm text-muted-foreground">No history yet.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between sm:space-y-0">
                <div>
                  <CardTitle className="text-base capitalize">{item.category}</CardTitle>
                  <CardDescription>{formatDate(item.createdAt)} · {item.tokensUsed} tokens</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => favorite(item)}>
                    <Star className={`h-4 w-4 ${item.favorite ? "fill-current text-primary" : ""}`} />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => navigator.clipboard.writeText(item.prompt).then(() => toast.success("Prompt copied"))}>
                    <RefreshCcw className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => navigator.clipboard.writeText(item.response).then(() => toast.success("Response copied"))}>
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => remove(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-md bg-muted p-3 text-sm">{item.prompt}</div>
                <MarkdownRenderer content={item.response} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
