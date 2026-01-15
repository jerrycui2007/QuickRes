import { FileText, Sparkles, Download, History } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Master Resume",
    description:
      "Create one comprehensive resume with all your experiences, projects, and skills. No length limits.",
  },
  {
    icon: Sparkles,
    title: "AI Tailoring",
    description:
      "Paste any job description and let AI select the most relevant content for a perfect one-page resume.",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    description:
      "Download your tailored resume as a professional PDF or get the LaTeX code for further customization.",
  },
  {
    icon: History,
    title: "Resume History",
    description:
      "Keep track of all your tailored resumes. Perfect for managing multiple job applications.",
  },
];

export function Features() {
  return (
    <section className="py-20 px-4 bg-zinc-50 dark:bg-zinc-900">
      <div className="container mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-zinc-900 dark:text-white">
          How It Works
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-zinc-100 p-3 dark:bg-zinc-800">
                <feature.icon className="h-6 w-6 text-zinc-900 dark:text-white" />
              </div>
              <h3 className="mb-2 font-semibold text-zinc-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
