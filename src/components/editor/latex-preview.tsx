"use client";

import { useEffect, useState, useRef } from "react";
import { AlertCircle } from "lucide-react";

interface LaTeXPreviewProps {
  latex: string;
}

export function LaTeXPreview({ latex }: LaTeXPreviewProps) {
  const [html, setHtml] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!latex.trim()) {
      setHtml("");
      setError(null);
      return;
    }

    const renderLatex = async () => {
      setLoading(true);
      setError(null);

      try {
        // Dynamically import latex.js to reduce bundle size
        const latexjs = await import("latex.js");
        const { parse, HtmlGenerator } = latexjs;

        const generator = new HtmlGenerator({ hyphenate: false });
        const doc = parse(latex, { generator });
        const renderedHtml = doc.htmlDocument().documentElement.outerHTML;

        setHtml(renderedHtml);
        setError(null);
      } catch (err) {
        console.error("LaTeX parsing error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to render LaTeX. Check your syntax."
        );
        setHtml("");
      } finally {
        setLoading(false);
      }
    };

    // Debounce rendering
    const timeoutId = setTimeout(renderLatex, 500);
    return () => clearTimeout(timeoutId);
  }, [latex]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-white dark:bg-zinc-950">
        <div className="text-sm text-zinc-500">Rendering preview...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white p-8 dark:bg-zinc-950">
        <div className="flex items-center gap-2 text-red-500">
          <AlertCircle className="h-5 w-5" />
          <span className="font-medium">LaTeX Error</span>
        </div>
        <p className="max-w-md text-center text-sm text-zinc-600 dark:text-zinc-400">
          {error}
        </p>
        <p className="text-xs text-zinc-500">
          Note: Some advanced LaTeX features may not be supported in the preview.
        </p>
      </div>
    );
  }

  if (!html) {
    return (
      <div className="flex h-full items-center justify-center bg-white dark:bg-zinc-950">
        <p className="text-sm text-zinc-500">
          Start typing LaTeX to see the preview
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full overflow-auto bg-white p-8 dark:bg-zinc-950"
    >
      <div
        className="latex-preview mx-auto max-w-[8.5in] bg-white p-8 shadow-lg"
        style={{ minHeight: "11in" }}
      >
        <iframe
          srcDoc={html}
          title="LaTeX Preview"
          className="h-full w-full border-0"
          style={{ minHeight: "11in" }}
          sandbox="allow-same-origin"
        />
      </div>
    </div>
  );
}
