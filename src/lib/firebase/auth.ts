import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config";

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  if (!auth) {
    throw new Error("Firebase auth is not initialized");
  }

  try {
    const result = await signInWithPopup(auth, googleProvider);
    await createUserDocument(result.user);
    return result.user;
  } catch (error: unknown) {
    const firebaseError = error as { code?: string };
    // Fallback to redirect for mobile or popup blocked
    if (
      firebaseError.code === "auth/popup-blocked" ||
      firebaseError.code === "auth/popup-closed-by-user"
    ) {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    throw error;
  }
};

export const signOut = async () => {
  if (!auth) {
    throw new Error("Firebase auth is not initialized");
  }
  return firebaseSignOut(auth);
};

export const onAuthChange = (callback: (user: User | null) => void) => {
  if (!auth) {
    // Return a no-op unsubscribe function if auth is not initialized
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

const createUserDocument = async (user: User) => {
  if (!db) {
    console.warn("Firestore is not initialized");
    return;
  }

  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
};
