"use client";

import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/components/auth/auth-provider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Sparkles, History, ArrowRight } from "lucide-react";

const quickActions = [
  {
    title: "Master Resume",
    description: "Edit your comprehensive master resume",
    icon: FileText,
    href: "/editor",
    color: "bg-blue-500",
  },
  {
    title: "Tailor Resume",
    description: "Generate a tailored resume for a job",
    icon: Sparkles,
    href: "/tailor",
    color: "bg-yellow-500",
  },
  {
    title: "View History",
    description: "See your past generated resumes",
    icon: History,
    href: "/history",
    color: "bg-green-500",
  },
];

function DashboardContent() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Welcome back, {user?.displayName?.split(" ")[0]}!
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Ready to tailor your resume for your next opportunity?
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardHeader>
                <div
                  className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}
                >
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="gap-2 px-0">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>
            Follow these steps to create your first tailored resume
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4">
            <li className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium dark:bg-zinc-800">
                1
              </span>
              <div>
                <p className="font-medium">Create your Master Resume</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Add all your experiences, projects, and skills in LaTeX format
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium dark:bg-zinc-800">
                2
              </span>
              <div>
                <p className="font-medium">Paste a Job Description</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Copy the job posting you want to apply for
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium dark:bg-zinc-800">
                3
              </span>
              <div>
                <p className="font-medium">Generate & Download</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Let AI create a tailored resume and download it as PDF
                </p>
              </div>
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
