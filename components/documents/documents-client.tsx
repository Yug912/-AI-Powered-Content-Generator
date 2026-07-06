"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CopyPlus, Edit3, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MarkdownEditor } from "@/components/markdown-editor";
import { ExportButtons } from "@/components/export-buttons";
import { formatDate } from "@/lib/utils";
import type { DocumentRecordDto } from "@/types";

export function DocumentsClient() {
  const [documents, setDocuments] = useState<DocumentRecordDto[]>([]);
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState("all");
  const [editing, setEditing] = useState<DocumentRecordDto | null>(null);

  const folders = useMemo(() => ["all", ...Array.from(new Set(documents.map((doc) => doc.folder)))], [documents]);

  const load = useCallback(async () => {
    const params = new URLSearchParams({ search, folder });
    const response = await fetch(`/api/documents?${params.toString()}`);
    const data = await response.json();
    setDocuments(data.documents ?? []);
  }, [folder, search]);

  useEffect(() => {
    const id = setTimeout(load, 250);
    return () => clearTimeout(id);
  }, [load]);

  async function update(doc: DocumentRecordDto, patch: Partial<DocumentRecordDto>) {
    const response = await fetch(`/api/documents/${doc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch)
    });
    if (!response.ok) return toast.error("Update failed");
    await load();
    toast.success("Document updated");
  }

  async function duplicate(doc: DocumentRecordDto) {
    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: `${doc.title} copy`, content: doc.content, folder: doc.folder, favorite: doc.favorite })
    });
    await load();
    toast.success("Document duplicated");
  }

  async function remove(id: string) {
    await fetch(`/api/documents/${id}`, { method: "DELETE" });
    setDocuments((current) => current.filter((doc) => doc.id !== id));
    toast.success("Document deleted");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Saved Documents</h1>
        <p className="text-muted-foreground">Organize, edit, duplicate, and export generated content.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search documents" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <Select className="sm:w-48" value={folder} onChange={(event) => setFolder(event.target.value)}>
          {folders.map((item) => <option key={item} value={item}>{item === "all" ? "All folders" : item}</option>)}
        </Select>
      </div>

      {documents.length === 0 ? (
        <Card><CardContent className="grid min-h-48 place-items-center text-sm text-muted-foreground">No saved documents yet.</CardContent></Card>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {documents.map((doc) => (
            <Card key={doc.id}>
              <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between sm:space-y-0">
                <div>
                  <CardTitle className="text-base">{doc.title}</CardTitle>
                  <CardDescription>{doc.folder} · Updated {formatDate(doc.updatedAt)}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => update(doc, { favorite: !doc.favorite })}>
                    <Star className={`h-4 w-4 ${doc.favorite ? "fill-current text-primary" : ""}`} />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => setEditing(doc)}>
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => duplicate(doc)}>
                    <CopyPlus className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => remove(doc.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-h-80 overflow-auto rounded-md border p-4">
                  <MarkdownEditor value={doc.content} onChange={(content) => update(doc, { content })} />
                </div>
                <ExportButtons title={doc.title} content={doc.content} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Edit document</CardTitle>
              <CardDescription>Rename or move this document to another folder.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} />
              <Input value={editing.folder} onChange={(event) => setEditing({ ...editing, folder: event.target.value })} />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
                <Button onClick={() => update(editing, { title: editing.title, folder: editing.folder }).then(() => setEditing(null))}>
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
