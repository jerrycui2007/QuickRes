"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/components/auth/auth-provider";
import { useMasterResume } from "@/hooks/use-master-resume";
import { JobDescriptionInput } from "@/components/tailor/job-description-input";
import { ResultView } from "@/components/tailor/result-view";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { downloadLatex } from "@/lib/latex/pdf-generator";
import { Sparkles, AlertCircle, FileText } from "lucide-react";
import { auth } from "@/lib/firebase/config";

interface TailorResult {
  tailoredLatex: string;
  jobTitle: string;
  companyName: string;
}

function TailorContent() {
  const { content: masterResume, loading: loadingResume } = useMasterResume();
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<TailorResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleTailor = async () => {
    if (!masterResume.trim()) {
      setError("Please create your master resume first");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = await auth?.currentUser?.getIdToken();

      const response = await fetch("/api/tailor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          masterResumeLatex: masterResume,
          jobDescription,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to tailor resume");
      }

      const data = await response.json();
      setResult({
        tailoredLatex: data.tailoredLatex,
        jobTitle: data.jobTitle,
        companyName: data.companyName,
      });
    } catch (err) {
      console.error("Tailor error:", err);
      setError(err instanceof Error ? err.message : "Failed to tailor resume");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current || !result) return;

    try {
      const { generatePDF } = await import("@/lib/latex/pdf-generator");
      const previewElement = previewRef.current.querySelector(".latex-preview");
      if (previewElement) {
        await generatePDF(
          previewElement as HTMLElement,
          `resume-${result.companyName.toLowerCase().replace(/\s+/g, "-")}.pdf`
        );
      }
    } catch (err) {
      console.error("PDF generation error:", err);
      setError("Failed to generate PDF. Try downloading the LaTeX file instead.");
    }
  };

  const handleDownloadLatex = () => {
    if (!result) return;
    downloadLatex(
      result.tailoredLatex,
      `resume-${result.companyName.toLowerCase().replace(/\s+/g, "-")}.tex`
    );
  };

  if (loadingResume) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Show result view if we have a result
  if (result) {
    return (
      <div ref={previewRef} className="h-[calc(100vh-4rem)]">
        <ResultView
          tailoredLatex={result.tailoredLatex}
          jobTitle={result.jobTitle}
          companyName={result.companyName}
          onBack={() => setResult(null)}
          onDownloadPDF={handleDownloadPDF}
          onDownloadLatex={handleDownloadLatex}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Tailor Your Resume
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Paste a job description and let AI create a tailored one-page resume
        </p>
      </div>

      {!masterResume.trim() ? (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-yellow-600">
              <AlertCircle className="h-5 w-5" />
              <CardTitle className="text-lg">Master Resume Required</CardTitle>
            </div>
            <CardDescription>
              You need to create your master resume before you can tailor it for
              job applications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/editor">
              <Button className="gap-2">
                <FileText className="h-4 w-4" />
                Create Master Resume
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Job Description</CardTitle>
            <CardDescription>
              Paste the full job posting to get the best results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              disabled={loading}
            />

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <Button
              onClick={handleTailor}
              disabled={loading || !jobDescription.trim()}
              className="w-full gap-2"
              size="lg"
            >
              {loading ? (
                <>
                  <LoadingSpinner size="sm" />
                  Tailoring your resume...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Tailored Resume
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function TailorPage() {
  return (
    <ProtectedRoute>
      <TailorContent />
    </ProtectedRoute>
  );
}
