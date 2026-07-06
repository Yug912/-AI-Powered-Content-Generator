"use client";

import { Download, FileDown, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

function download(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapePdfText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function createTextPdf(content: string) {
  const pageWidth = 595;
  const pageHeight = 842;
  const margin = 48;
  const lineHeight = 14;
  const maxChars = 88;
  const rawLines = content.split(/\r?\n/).flatMap((line) => {
    if (!line) return [""];
    const chunks: string[] = [];
    for (let index = 0; index < line.length; index += maxChars) {
      chunks.push(line.slice(index, index + maxChars));
    }
    return chunks;
  });

  const pages: string[][] = [[]];
  let y = pageHeight - margin;
  rawLines.forEach((line) => {
    if (y < margin) {
      pages.push([]);
      y = pageHeight - margin;
    }
    pages[pages.length - 1].push(line);
    y -= lineHeight;
  });

  const objects: string[] = [];
  const pageRefs: number[] = [];
  const fontRef = 3;
  objects[0] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[1] = "";
  objects[2] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

  pages.forEach((lines) => {
    const contentStream = [
      "BT",
      "/F1 11 Tf",
      `${margin} ${pageHeight - margin} Td`,
      ...lines.flatMap((line, index) => [
        index === 0 ? "" : `0 -${lineHeight} Td`,
        `(${escapePdfText(line)}) Tj`
      ]).filter(Boolean),
      "ET"
    ].join("\n");

    const streamRef = objects.length + 1;
    objects.push(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`);
    const pageRef = objects.length + 1;
    pageRefs.push(pageRef);
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRef} 0 R >> >> /Contents ${streamRef} 0 R >>`);
  });

  objects[1] = `<< /Type /Pages /Kids [${pageRefs.map((ref) => `${ref} 0 R`).join(" ")}] /Count ${pageRefs.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return pdf;
}

export function ExportButtons({ title, content }: { title: string; content: string }) {
  const baseName = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") || "document";

  function exportPdf() {
    download(`${baseName}.pdf`, createTextPdf(content), "application/pdf");
    toast.success("PDF downloaded");
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => download(`${baseName}.md`, content, "text/markdown")}>
        <FileText className="h-4 w-4" /> Markdown
      </Button>
      <Button variant="outline" size="sm" onClick={() => download(`${baseName}.txt`, content, "text/plain")}>
        <Download className="h-4 w-4" /> Text
      </Button>
      <Button variant="outline" size="sm" onClick={exportPdf}>
        <FileDown className="h-4 w-4" /> PDF
      </Button>
    </div>
  );
}
