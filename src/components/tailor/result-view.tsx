"use client";

import { Button } from "@/components/ui/button";
import { LaTeXPreview } from "@/components/editor/latex-preview";
import { Download, FileText, Copy, Check, ArrowLeft } from "lucide-react";
import { useState } from "react";

interface ResultViewProps {
  tailoredLatex: string;
  jobTitle: string;
  companyName: string;
  onBack: () => void;
  onDownloadPDF: () => void;
  onDownloadLatex: () => void;
}

export function ResultView({
  tailoredLatex,
  jobTitle,
  companyName,
  onBack,
  onDownloadPDF,
  onDownloadLatex,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tailoredLatex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h2 className="font-semibold">{jobTitle}</h2>
            <p className="text-sm text-zinc-500">{companyName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="gap-2"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied!" : "Copy LaTeX"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onDownloadLatex}
            className="gap-2"
          >
            <FileText className="h-4 w-4" />
            Download .tex
          </Button>
          <Button size="sm" onClick={onDownloadPDF} className="gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Preview */}
      <div className="flex-1 overflow-hidden">
        <LaTeXPreview latex={tailoredLatex} />
      </div>
    </div>
  );
}
