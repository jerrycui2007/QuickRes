"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { LoginButton } from "@/components/auth/login-button";
import { Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  const { user } = useAuth();

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto text-center max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          <span>AI-Powered Resume Tailoring</span>
        </div>

        <h1 className="mb-6 text-5xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-6xl">
          Tailor Your Resume
          <br />
          <span className="text-zinc-500">in Seconds</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Create one master resume with all your experience. Let AI customize it
          for each job application, selecting the most relevant content to fit
          on a single page.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {user ? (
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </section>
  );
}
