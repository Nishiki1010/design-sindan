"use client";

import { motion } from "framer-motion";

const messages = [
  "ロゴ画像を読み込んでいます...",
  "視認性を分析中...",
  "独自性を評価中...",
  "業種適合性をチェック中...",
  "信頼感を測定中...",
  "汎用性を確認中...",
  "改善ポイントを生成中...",
];

export default function LoadingDiagnosis() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-16"
    >
      <div className="relative w-24 h-24 mx-auto mb-8">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-surface-dark"
          style={{ borderTopColor: "#3182ce" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-3 rounded-full border-4 border-surface-dark"
          style={{ borderBottomColor: "#1a365d" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <h2 className="text-xl font-bold text-primary-dark mb-3">
        AIが診断中です
      </h2>

      <div className="h-6">
        {messages.map((msg, i) => (
          <motion.p
            key={msg}
            className="text-sm text-gray-500 absolute left-0 right-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 3,
              delay: i * 3,
              repeat: Infinity,
              repeatDelay: (messages.length - 1) * 3,
              times: [0, 0.1, 0.9, 1],
            }}
          >
            {msg}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}
