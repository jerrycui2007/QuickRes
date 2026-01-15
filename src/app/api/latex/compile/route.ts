import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { latex } = body;

    if (!latex) {
      return NextResponse.json(
        { error: "Missing latex content" },
        { status: 400 }
      );
    }

    // Use latex.ytotech.com API for compilation
    const response = await fetch("https://latex.ytotech.com/builds/sync", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        compiler: "pdflatex",
        resources: [
          {
            main: true,
            content: latex,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("LaTeX compilation error:", errorText);

      // Try to extract meaningful error message
      let errorMessage = "LaTeX compilation failed";
      if (errorText.includes("!")) {
        // LaTeX errors typically start with !
        const errorMatch = errorText.match(/!(.*?)(?:\n|$)/);
        if (errorMatch) {
          errorMessage = errorMatch[1].trim();
        }
      }

      return NextResponse.json(
        { error: errorMessage, details: errorText },
        { status: 400 }
      );
    }

    // Return the PDF as binary
    const pdfBuffer = await response.arrayBuffer();

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Cache-Control": "private, max-age=60",
      },
    });
  } catch (error) {
    console.error("Error compiling LaTeX:", error);
    return NextResponse.json(
      { error: "Failed to compile LaTeX. Please try again." },
      { status: 500 }
    );
  }
}
