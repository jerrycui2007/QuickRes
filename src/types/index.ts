import { Timestamp } from "firebase/firestore";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface MasterResume {
  uid: string;
  latexContent: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface GeneratedResume {
  id?: string;
  uid: string;
  jobDescription: string;
  jobTitle: string;
  companyName: string;
  tailoredLatex: string;
  createdAt: Timestamp;
}

export interface TailorRequest {
  masterResumeLatex: string;
  jobDescription: string;
}

export interface TailorResponse {
  tailoredLatex: string;
  extractedInfo: {
    jobTitle: string;
    companyName: string;
  };
}
