import { NextRequest, NextResponse } from "next/server";
import { tailorResume } from "@/lib/gemini/client";
import { verifyIdToken, incrementResumeCounter } from "@/lib/firebase/admin";
import { saveGeneratedResume } from "@/lib/firebase/firestore";

export async function POST(request: NextRequest) {
  try {
    // Get the authorization token
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing authorization token" },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decodedToken = await verifyIdToken(token);

    if (!decodedToken) {
      return NextResponse.json(
        { error: "Invalid authorization token" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { masterResumeLatex, jobDescription } = body;

    if (!masterResumeLatex || !jobDescription) {
      return NextResponse.json(
        { error: "Missing masterResumeLatex or jobDescription" },
        { status: 400 }
      );
    }

    // Call Gemini to tailor the resume
    const { tailoredLatex, jobTitle, companyName } = await tailorResume(
      masterResumeLatex,
      jobDescription
    );

    // Save to history
    const resumeId = await saveGeneratedResume(
      decodedToken.uid,
      jobDescription,
      jobTitle,
      companyName,
      tailoredLatex
    );

    // Increment global counter
    await incrementResumeCounter();

    return NextResponse.json({
      success: true,
      tailoredLatex,
      jobTitle,
      companyName,
      resumeId,
    });
  } catch (error) {
    console.error("Error tailoring resume:", error);
    return NextResponse.json(
      { error: "Failed to tailor resume. Please try again." },
      { status: 500 }
    );
  }
}
