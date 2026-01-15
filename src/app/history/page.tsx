"use client";

import { useState, useRef } from "react";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useHistory } from "@/hooks/use-history";
import { HistoryList } from "@/components/history/history-list";
import { ResultView } from "@/components/tailor/result-view";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { downloadLatex } from "@/lib/latex/pdf-generator";
import type { GeneratedResume } from "@/types";
import { AlertCircle } from "lucide-react";

function HistoryContent() {
  const { resumes, loading, error, deleteResume } = useHistory();
  const [selectedResume, setSelectedResume] = useState<GeneratedResume | null>(
    null
  );
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownloadLatex = (resume: GeneratedResume) => {
    downloadLatex(
      resume.tailoredLatex,
      `resume-${resume.companyName.toLowerCase().replace(/\s+/g, "-")}.tex`
    );
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current || !selectedResume) return;

    try {
      const { generatePDF } = await import("@/lib/latex/pdf-generator");
      const previewElement = previewRef.current.querySelector(".latex-preview");
      if (previewElement) {
        await generatePDF(
          previewElement as HTMLElement,
          `resume-${selectedResume.companyName.toLowerCase().replace(/\s+/g, "-")}.pdf`
        );
      }
    } catch (err) {
      console.error("PDF generation error:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Show selected resume detail view
  if (selectedResume) {
    return (
      <div ref={previewRef} className="h-[calc(100vh-4rem)]">
        <ResultView
          tailoredLatex={selectedResume.tailoredLatex}
          jobTitle={selectedResume.jobTitle}
          companyName={selectedResume.companyName}
          onBack={() => setSelectedResume(null)}
          onDownloadPDF={handleDownloadPDF}
          onDownloadLatex={() => handleDownloadLatex(selectedResume)}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Resume History
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          View and manage your previously generated resumes
        </p>
      </div>

      {error && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-950 dark:text-red-400">
          <AlertCircle className="h-5 w-5" />
          {error}
        </div>
      )}

      <HistoryList
        resumes={resumes}
        onView={setSelectedResume}
        onDelete={deleteResume}
        onDownloadLatex={handleDownloadLatex}
      />
    </div>
  );
}

export default function HistoryPage() {
  return (
    <ProtectedRoute>
      <HistoryContent />
    </ProtectedRoute>
  );
}
