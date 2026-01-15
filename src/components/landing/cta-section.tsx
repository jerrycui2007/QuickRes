"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { LoginButton } from "@/components/auth/login-button";
import { CounterDisplay } from "./counter-display";

export function CTASection() {
  const { user } = useAuth();

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-12">
          <CounterDisplay />
        </div>

        <h2 className="mb-6 text-3xl font-bold text-zinc-900 dark:text-white">
          Ready to land your dream job?
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-zinc-600 dark:text-zinc-400">
          Join thousands of job seekers who use QuickRes to create perfectly
          tailored resumes for every application.
        </p>

        {user ? (
          <Link href="/tailor">
            <Button size="lg">Start Tailoring</Button>
          </Link>
        ) : (
          <LoginButton />
        )}
      </div>
    </section>
  );
}
