"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface LaTeXPreviewProps {
  latex: string;
}

export function LaTeXPreview({ latex }: LaTeXPreviewProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const previousUrlRef = useRef<string | null>(null);

  const compileLatex = useCallback(async (latexContent: string) => {
    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setLoading(true);
    setError(null);
    setErrorDetails(null);

    try {
      const response = await fetch("/api/latex/compile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ latex: latexContent }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.error || "Compilation failed");
        setErrorDetails(errorData.details || null);
        setPdfUrl(null);
        return;
      }

      // Get the PDF blob and create a URL
      const pdfBlob = await response.blob();
      const url = URL.createObjectURL(pdfBlob);

      // Clean up previous URL to prevent memory leaks
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }
      previousUrlRef.current = url;

      setPdfUrl(url);
      setError(null);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        // Request was cancelled, ignore
        return;
      }
      console.error("LaTeX compilation error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to compile LaTeX. Please try again."
      );
      setPdfUrl(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!latex.trim()) {
      setPdfUrl(null);
      setError(null);
      setErrorDetails(null);
      return;
    }

    // Debounce compilation to avoid excessive API calls
    const timeoutId = setTimeout(() => {
      compileLatex(latex);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [latex, compileLatex]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-zinc-100 dark:bg-zinc-900">
        <RefreshCw className="h-6 w-6 animate-spin text-zinc-500" />
        <div className="text-sm text-zinc-500">Compiling LaTeX...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-start gap-4 overflow-auto bg-zinc-100 p-8 dark:bg-zinc-900">
        <div className="flex items-center gap-2 text-red-500">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span className="font-medium">LaTeX Compilation Error</span>
        </div>
        <p className="max-w-md text-center text-sm text-zinc-600 dark:text-zinc-400">
          {error}
        </p>
        {errorDetails && (
          <details className="w-full max-w-2xl">
            <summary className="cursor-pointer text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
              Show full error log
            </summary>
            <pre className="mt-2 max-h-64 overflow-auto rounded bg-zinc-800 p-4 text-xs text-zinc-300">
              {errorDetails}
            </pre>
          </details>
        )}
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="flex h-full items-center justify-center bg-zinc-100 dark:bg-zinc-900">
        <p className="text-sm text-zinc-500">
          Start typing LaTeX to see the preview
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-zinc-100 dark:bg-zinc-900">
      <iframe
        src={pdfUrl}
        title="LaTeX Preview"
        className="h-full w-full border-0"
      />
    </div>
  );
}
