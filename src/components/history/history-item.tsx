"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Eye, Download, FileText, Calendar } from "lucide-react";
import type { GeneratedResume } from "@/types";
import { Timestamp } from "firebase/firestore";

interface HistoryItemProps {
  resume: GeneratedResume;
  onView: (resume: GeneratedResume) => void;
  onDelete: (id: string) => Promise<void>;
  onDownloadLatex: (resume: GeneratedResume) => void;
}

export function HistoryItem({
  resume,
  onView,
  onDelete,
  onDownloadLatex,
}: HistoryItemProps) {
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    if (!resume.id) return;
    setDeleting(true);
    try {
      await onDelete(resume.id);
    } finally {
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  const formatDate = (timestamp: Timestamp) => {
    if (!timestamp?.toDate) return "Unknown date";
    return timestamp.toDate().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Card className="transition-shadow hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg">{resume.jobTitle}</CardTitle>
              <p className="text-sm text-zinc-500">{resume.companyName}</p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onView(resume)}
                title="View resume"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDownloadLatex(resume)}
                title="Download LaTeX"
              >
                <FileText className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowConfirm(true)}
                title="Delete"
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-1 text-xs text-zinc-500">
            <Calendar className="h-3 w-3" />
            {formatDate(resume.createdAt)}
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {resume.jobDescription.substring(0, 150)}...
          </p>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 max-w-md rounded-lg bg-white p-6 dark:bg-zinc-900">
            <h3 className="mb-2 text-lg font-semibold">Delete Resume?</h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              Are you sure you want to delete this tailored resume for{" "}
              <strong>{resume.jobTitle}</strong> at{" "}
              <strong>{resume.companyName}</strong>? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowConfirm(false)}
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
