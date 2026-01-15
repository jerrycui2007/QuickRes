import { FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            <span className="font-semibold">QuickRes</span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Built with AI to help you land your dream job.
          </p>
        </div>
      </div>
    </footer>
  );
}
