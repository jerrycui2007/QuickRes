"use client";

import { useState } from "react";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { LaTeXEditor } from "@/components/editor/latex-editor";
import { LaTeXPreview } from "@/components/editor/latex-preview";
import { SplitView } from "@/components/editor/split-view";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { useMasterResume } from "@/hooks/use-master-resume";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { SAMPLE_LATEX_TEMPLATE } from "@/lib/constants";

function EditorContent() {
  const { content, setContent, loading, saving, lastSaved, save } =
    useMasterResume();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLoadTemplate = () => {
    if (content.trim()) {
      setShowConfirm(true);
    } else {
      setContent(SAMPLE_LATEX_TEMPLATE);
    }
  };

  const confirmLoadTemplate = () => {
    setContent(SAMPLE_LATEX_TEMPLATE);
    setShowConfirm(false);
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <EditorToolbar
        onSave={save}
        onLoadTemplate={handleLoadTemplate}
        saving={saving}
        lastSaved={lastSaved}
      />

      <div className="flex-1 overflow-hidden">
        <SplitView
          left={
            <LaTeXEditor value={content} onChange={setContent} onSave={save} />
          }
          right={<LaTeXPreview latex={content} />}
        />
      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 max-w-md rounded-lg bg-white p-6 dark:bg-zinc-900">
            <h3 className="mb-2 text-lg font-semibold">Load Sample Template?</h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              This will replace your current content with the sample template.
              Your current work will be lost.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                onClick={confirmLoadTemplate}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                Load Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EditorPage() {
  return (
    <ProtectedRoute>
      <EditorContent />
    </ProtectedRoute>
  );
}
