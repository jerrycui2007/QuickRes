"use client";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Save, FileText, RotateCcw, Check } from "lucide-react";

interface EditorToolbarProps {
  onSave: () => void;
  onLoadTemplate: () => void;
  saving: boolean;
  lastSaved: Date | null;
}

export function EditorToolbar({
  onSave,
  onLoadTemplate,
  saving,
  lastSaved,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center gap-2">
        <Button onClick={onSave} disabled={saving} size="sm" className="gap-2">
          {saving ? (
            <LoadingSpinner size="sm" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save
        </Button>
        <Button
          onClick={onLoadTemplate}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <FileText className="h-4 w-4" />
          Load Template
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm text-zinc-500">
        {lastSaved && (
          <span className="flex items-center gap-1">
            <Check className="h-3 w-3 text-green-500" />
            Saved {formatTimeAgo(lastSaved)}
          </span>
        )}
      </div>
    </div>
  );
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return date.toLocaleDateString();
}
