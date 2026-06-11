"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthView } from "@/components/AuthView";
import { AssessmentView } from "@/components/AssessmentView";
import { useAuth } from "@/lib/auth-context";

export default function AuthPage() {
  const [showAssessment, setShowAssessment] = useState(false);
  const { auth, setAuth, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && auth) {
      const done = localStorage.getItem("gammar-assessment-done");
      if (done === "true") {
        router.replace("/dashboard");
      } else {
        setShowAssessment(true);
      }
    }
  }, [auth, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f3f9fa]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  if (showAssessment) {
    return (
      <AssessmentView
        onComplete={() => {
          localStorage.setItem("gammar-assessment-done", "true");
          router.replace("/dashboard");
        }}
      />
    );
  }

  return (
    <AuthView
      onSuccess={(result) => {
        setAuth(result);
        setShowAssessment(true);
      }}
    />
  );
}
