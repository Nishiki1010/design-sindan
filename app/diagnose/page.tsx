"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import StepForm from "@/components/StepForm";
import ImageUploader from "@/components/ImageUploader";
import LoadingDiagnosis from "@/components/LoadingDiagnosis";
import DiagnosisResult from "@/components/DiagnosisResult";
import type { DiagnosisResponse } from "@/lib/types";
import Link from "next/link";

type FormData = {
  companyName: string;
  industry: string;
  email: string;
};

export default function DiagnosePage() {
  const [step, setStep] = useState<"form" | "upload" | "loading" | "result">(
    "form"
  );
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    industry: "",
    email: "",
  });
  const [result, setResult] = useState<DiagnosisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reportSent, setReportSent] = useState(false);
  const [reportSending, setReportSending] = useState(false);

  const handleUpload = async (file: File) => {
    setStep("loading");
    setError(null);

    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("companyName", formData.companyName);
      fd.append("industry", formData.industry);

      const res = await fetch("/api/diagnose", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "診断に失敗しました");
      }

      const data: DiagnosisResponse = await res.json();
      setResult(data);
      setStep("result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
      setStep("upload");
    }
  };

  const handleSendReport = async () => {
    if (!result) return;
    setReportSending(true);

    try {
      const res = await fetch("/api/send-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          companyName: formData.companyName,
          result,
        }),
      });

      if (!res.ok) throw new Error("送信失敗");
      setReportSent(true);
    } catch {
      alert("メール送信に失敗しました。もう一度お試しください。");
    } finally {
      setReportSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-bold text-primary-dark"
          >
            ロゴ診断AI
          </Link>
          {step !== "result" && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span
                className={
                  step === "form" ? "text-accent font-medium" : ""
                }
              >
                情報入力
              </span>
              <span>→</span>
              <span
                className={
                  step === "upload" ? "text-accent font-medium" : ""
                }
              >
                アップロード
              </span>
              <span>→</span>
              <span
                className={
                  step === "loading" ? "text-accent font-medium" : ""
                }
              >
                診断
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="max-w-xl mx-auto px-6 py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === "form" && (
            <StepForm
              key="form"
              formData={formData}
              onChange={setFormData}
              onNext={() => setStep("upload")}
            />
          )}
          {step === "upload" && (
            <ImageUploader
              key="upload"
              onUpload={handleUpload}
              onBack={() => setStep("form")}
            />
          )}
          {step === "loading" && <LoadingDiagnosis key="loading" />}
          {step === "result" && result && (
            <DiagnosisResult
              key="result"
              result={result}
              onSendReport={handleSendReport}
              reportSent={reportSent}
              reportSending={reportSending}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
