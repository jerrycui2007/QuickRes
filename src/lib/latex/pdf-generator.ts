"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generatePDF(
  previewElement: HTMLElement,
  filename: string = "resume.pdf"
) {
  // Find the iframe inside the preview element
  const iframe = previewElement.querySelector("iframe");
  if (!iframe) {
    throw new Error("Preview iframe not found");
  }

  // Get the iframe document
  const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!iframeDoc) {
    throw new Error("Could not access iframe content");
  }

  // Create a canvas from the iframe content
  const canvas = await html2canvas(iframeDoc.body, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
  });

  // Create PDF with A4 dimensions
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  // Calculate dimensions to fit the content
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

  const imgX = (pdfWidth - imgWidth * ratio) / 2;
  const imgY = 0;

  // Add the image to the PDF
  const imgData = canvas.toDataURL("image/png");
  pdf.addImage(
    imgData,
    "PNG",
    imgX,
    imgY,
    imgWidth * ratio,
    imgHeight * ratio
  );

  // Download the PDF
  pdf.save(filename);
}

export function downloadLatex(latexContent: string, filename: string = "resume.tex") {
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
