import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getDatabase, Database } from "firebase-admin/database";

// Check if we have the required admin config
const hasAdminConfig =
  process.env.FIREBASE_ADMIN_PROJECT_ID &&
  process.env.FIREBASE_ADMIN_CLIENT_EMAIL &&
  process.env.FIREBASE_ADMIN_PRIVATE_KEY;

let adminApp: App | undefined;
let adminAuth: Auth | undefined;
let adminDb: Database | undefined;

if (hasAdminConfig) {
  const firebaseAdminConfig = {
    credential: cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID!,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL!,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY!.replace(/\\n/g, "\n"),
    }),
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  };

  // Initialize Firebase Admin only once
  adminApp = getApps().length === 0 ? initializeApp(firebaseAdminConfig) : getApps()[0];
  adminAuth = getAuth(adminApp);
  adminDb = getDatabase(adminApp);
}

export { adminAuth, adminDb };

export async function verifyIdToken(token: string) {
  if (!adminAuth) {
    console.error("Firebase Admin auth is not initialized");
    return null;
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    return decodedToken;
  } catch (error) {
    console.error("Error verifying token:", error);
    return null;
  }
}

export async function incrementResumeCounter() {
  if (!adminDb) {
    console.error("Firebase Admin database is not initialized");
    return;
  }

  const counterRef = adminDb.ref("counters/resumes/total");
  await counterRef.transaction((current) => (current || 0) + 1);
}
