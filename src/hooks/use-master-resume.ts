"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { getMasterResume, saveMasterResume } from "@/lib/firebase/firestore";

export function useMasterResume() {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load master resume on mount
  useEffect(() => {
    const loadResume = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const resume = await getMasterResume(user.uid);
        if (resume) {
          setContent(resume.latexContent);
        }
      } catch (err) {
        console.error("Error loading master resume:", err);
        setError("Failed to load your resume");
      } finally {
        setLoading(false);
      }
    };

    loadResume();
  }, [user]);

  // Save master resume
  const save = useCallback(async () => {
    if (!user || saving) return;

    setSaving(true);
    setError(null);

    try {
      await saveMasterResume(user.uid, content);
      setLastSaved(new Date());
    } catch (err) {
      console.error("Error saving master resume:", err);
      setError("Failed to save your resume");
    } finally {
      setSaving(false);
    }
  }, [user, content, saving]);

  // Auto-save with debounce
  useEffect(() => {
    if (!user || loading || !content) return;

    const timeoutId = setTimeout(() => {
      save();
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [content, user, loading]);

  return {
    content,
    setContent,
    loading,
    saving,
    lastSaved,
    error,
    save,
  };
}
