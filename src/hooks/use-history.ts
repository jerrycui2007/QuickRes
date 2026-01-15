"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import {
  getGeneratedResumes,
  deleteGeneratedResume,
} from "@/lib/firebase/firestore";
import type { GeneratedResume } from "@/types";

export function useHistory() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<GeneratedResume[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadResumes = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getGeneratedResumes(user.uid);
      setResumes(data);
    } catch (err) {
      console.error("Error loading history:", err);
      setError("Failed to load resume history");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadResumes();
  }, [loadResumes]);

  const deleteResume = async (id: string) => {
    try {
      await deleteGeneratedResume(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Error deleting resume:", err);
      throw err;
    }
  };

  return {
    resumes,
    loading,
    error,
    deleteResume,
    refresh: loadResumes,
  };
}
