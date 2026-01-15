import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  orderBy,
  getDocs,
  deleteDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";
import type { MasterResume, GeneratedResume } from "@/types";

// Master Resume operations
export const getMasterResume = async (uid: string): Promise<MasterResume | null> => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const docRef = doc(db, "masterResumes", uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data() as MasterResume;
  }
  return null;
};

export const saveMasterResume = async (uid: string, latexContent: string) => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const docRef = doc(db, "masterResumes", uid);
  const existing = await getDoc(docRef);

  if (existing.exists()) {
    await setDoc(docRef, {
      uid,
      latexContent,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } else {
    await setDoc(docRef, {
      uid,
      latexContent,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
};

// Generated Resume operations
export const saveGeneratedResume = async (
  uid: string,
  jobDescription: string,
  jobTitle: string,
  companyName: string,
  tailoredLatex: string
): Promise<string> => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const collectionRef = collection(db, "generatedResumes");
  const docRef = await addDoc(collectionRef, {
    uid,
    jobDescription,
    jobTitle,
    companyName,
    tailoredLatex,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getGeneratedResumes = async (uid: string): Promise<GeneratedResume[]> => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const collectionRef = collection(db, "generatedResumes");
  const q = query(
    collectionRef,
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );

  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as GeneratedResume[];
};

export const getGeneratedResume = async (id: string): Promise<GeneratedResume | null> => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const docRef = doc(db, "generatedResumes", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as GeneratedResume;
  }
  return null;
};

export const deleteGeneratedResume = async (id: string) => {
  if (!db) {
    throw new Error("Firestore is not initialized");
  }

  const docRef = doc(db, "generatedResumes", id);
  await deleteDoc(docRef);
};
