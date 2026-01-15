"use client";

export async function generatePDF(
  latexContent: string,
  filename: string = "resume.pdf"
) {
  const response = await fetch("/api/latex/compile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ latex: latexContent }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to compile LaTeX");
  }

  // Get the PDF blob and download it
  const pdfBlob = await response.blob();
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadLatex(
  latexContent: string,
  filename: string = "resume.tex"
) {
  const blob = new Blob([latexContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
