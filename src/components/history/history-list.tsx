"use client";

import { HistoryItem } from "./history-item";
import type { GeneratedResume } from "@/types";
import { FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HistoryListProps {
  resumes: GeneratedResume[];
  onView: (resume: GeneratedResume) => void;
  onDelete: (id: string) => Promise<void>;
  onDownloadLatex: (resume: GeneratedResume) => void;
}

export function HistoryList({
  resumes,
  onView,
  onDelete,
  onDownloadLatex,
}: HistoryListProps) {
  if (resumes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-700">
        <FileText className="mb-4 h-12 w-12 text-zinc-400" />
        <h3 className="mb-2 text-lg font-medium">No resumes yet</h3>
        <p className="mb-4 text-sm text-zinc-500">
          Your tailored resumes will appear here after you generate them.
        </p>
        <Link href="/tailor">
          <Button>Create Your First Tailored Resume</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {resumes.map((resume) => (
        <HistoryItem
          key={resume.id}
          resume={resume}
          onView={onView}
          onDelete={onDelete}
          onDownloadLatex={onDownloadLatex}
        />
      ))}
    </div>
  );
}
