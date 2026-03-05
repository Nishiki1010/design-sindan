"use client";

import { motion } from "framer-motion";
import RadarChart from "./RadarChart";
import BrandAxis from "./BrandAxis";
import ServiceSuggestion from "./ServiceSuggestion";
import type { DiagnosisResponse } from "@/lib/types";

type Props = {
  result: DiagnosisResponse;
  onSendReport: () => void;
  reportSent: boolean;
  reportSending: boolean;
};

export default function DiagnosisResult({
  result,
  onSendReport,
  reportSent,
  reportSending,
}: Props) {
  const scoreColor =
    result.overallScore >= 80
      ? "text-green-500"
      : result.overallScore >= 60
      ? "text-accent"
      : result.overallScore >= 40
      ? "text-yellow-500"
      : "text-red-500";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Overall Score */}
      <div className="text-center">
        <p className="text-sm text-gray-500 mb-2">総合スコア</p>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className={`text-7xl font-bold ${scoreColor}`}
        >
          {result.overallScore}
        </motion.div>
        <p className="text-gray-400 text-sm mt-1">/ 100点</p>
      </div>

      {/* Radar Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-primary-dark mb-4">
          5軸スコア
        </h3>
        <RadarChart scores={result.scores} />
      </div>

      {/* Brand Impression */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-primary-dark mb-5">
          ブランド印象分析
        </h3>
        <BrandAxis axes={result.brandAxes} />
      </div>

      {/* Improvements */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-primary-dark mb-4">
          改善ポイント
        </h3>
        <div className="space-y-4">
          {result.improvements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex gap-3"
            >
              <span className="flex-shrink-0 w-7 h-7 bg-accent/10 text-accent rounded-lg flex items-center justify-center text-sm font-semibold">
                {i + 1}
              </span>
              <div>
                <h4 className="font-medium text-primary-dark text-sm">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm mt-0.5">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Suggestions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <ServiceSuggestion services={result.suggestedServices} />
      </div>

      {/* Send Report CTA */}
      <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 text-white text-center">
        <h3 className="text-lg font-semibold mb-2">
          詳細レポートをメールで受け取る
        </h3>
        <p className="text-sm text-white/70 mb-4">
          より詳しい分析結果と改善アクションプランをお送りします
        </p>
        <button
          onClick={onSendReport}
          disabled={reportSent || reportSending}
          className="bg-white text-primary px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors disabled:opacity-70"
        >
          {reportSending
            ? "送信中..."
            : reportSent
            ? "送信しました"
            : "詳細レポートを受け取る"}
        </button>
      </div>
    </motion.div>
  );
}
