import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

export async function GET() {
  try {
    if (!adminDb) {
      return NextResponse.json({ count: 0 });
    }

    const counterRef = adminDb.ref("counters/resumes/total");
    const snapshot = await counterRef.get();
    const count = snapshot.val() || 0;

    return NextResponse.json({ count });
  } catch (error) {
    console.error("Error getting counter:", error);
    return NextResponse.json({ count: 0 });
  }
}
