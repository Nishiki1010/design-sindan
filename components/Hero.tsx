"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-surface to-surface-dark min-h-screen flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-light/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">
            AI Logo Diagnosis
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-dark leading-tight mb-6">
            あなたのロゴ、
            <br />
            <span className="text-accent">プロの目</span>で診断します
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            AIがロゴデザインを5つの観点から分析。
            <br className="hidden md:block" />
            改善ポイントと具体的なアクションプランをご提案します。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Link
            href="/diagnose"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-light transition-colors shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          >
            無料でロゴ診断する
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
          <p className="text-sm text-gray-400 mt-4">
            所要時間: 約2分 / 完全無料
          </p>
        </motion.div>
      </div>
    </section>
  );
}
