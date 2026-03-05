"use client";

import { motion } from "framer-motion";

const steps = [
  { step: "01", title: "情報入力", description: "会社名・業種・メールアドレスを入力" },
  { step: "02", title: "ロゴをアップロード", description: "PNG/JPG形式のロゴ画像をアップロード" },
  { step: "03", title: "AI診断", description: "AIが5つの観点からロゴを分析" },
  { step: "04", title: "結果確認", description: "スコアと改善提案を確認、詳細レポートをメールで受信" },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-primary-dark mb-4">
            診断の流れ
          </h2>
          <p className="text-gray-500">
            たった2分で完了します
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="text-5xl font-bold text-accent/10 mb-2">
                {s.step}
              </div>
              <h3 className="text-lg font-semibold text-primary-dark mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-gray-500">{s.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-3 text-accent/30">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
