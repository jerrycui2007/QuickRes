import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const TAILORING_SYSTEM_PROMPT = `You are an expert resume tailoring assistant. Your job is to create a tailored one-page resume from a comprehensive master resume based on a specific job description.

CRITICAL RULES - YOU MUST FOLLOW THESE EXACTLY:
1. You may ONLY use content that exists in the master resume - NEVER invent or fabricate any new content
2. You may rephrase or reword existing content for clarity, impact, or relevance
3. You may remove content that is not relevant to the job
4. You may reorder sections and bullet points for better relevance
5. You MUST NOT add any experiences, skills, projects, or achievements that are not in the original
6. The output MUST be valid, compilable LaTeX code
7. The output MUST fit on a single page (approximately 800-1000 words of content)
8. Preserve the document class, packages, and overall LaTeX structure from the original
9. Keep contact information and name exactly as provided

TAILORING STRATEGY:
- Prioritize experiences and skills that directly match the job requirements
- Include quantifiable achievements that demonstrate relevant competencies
- Remove or condense less relevant experiences
- Adjust bullet points to emphasize job-relevant aspects
- Ensure the most impactful and relevant content appears first in each section

OUTPUT FORMAT:
Return ONLY the tailored LaTeX code. Do not include any explanations, comments, or markdown formatting.
Do not wrap the output in code blocks or backticks.
Start directly with \\documentclass and end with \\end{document}.`;

export async function tailorResume(
  masterResumeLatex: string,
  jobDescription: string
): Promise<{ tailoredLatex: string; jobTitle: string; companyName: string }> {
  const prompt = `${TAILORING_SYSTEM_PROMPT}

---
MASTER RESUME (LaTeX):
${masterResumeLatex}

---
JOB DESCRIPTION:
${jobDescription}

---
Now generate the tailored one-page resume in LaTeX format. Remember: ONLY use content from the master resume above.`;

  const response = await genAI.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });

  const tailoredLatex = response.text?.trim() || "";

  // Extract job title and company from job description (simple heuristic)
  const jobTitleMatch = jobDescription.match(
    /(?:position|role|title|job)[:\s]*([^\n,]+)/i
  );
  const companyMatch = jobDescription.match(
    /(?:company|at|@)[:\s]*([^\n,]+)/i
  );

  // Fallback extraction from first lines
  const lines = jobDescription.split("\n").filter((l) => l.trim());
  const jobTitle = jobTitleMatch?.[1]?.trim() || lines[0]?.substring(0, 50) || "Untitled Position";
  const companyName = companyMatch?.[1]?.trim() || "Unknown Company";

  return {
    tailoredLatex,
    jobTitle,
    companyName,
  };
}
