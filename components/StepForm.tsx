"use client";

import { motion } from "framer-motion";

const industries = [
  "IT・テクノロジー",
  "飲食・フード",
  "小売・EC",
  "医療・ヘルスケア",
  "教育・スクール",
  "建設・不動産",
  "製造業",
  "金融・保険",
  "美容・サロン",
  "士業・コンサルティング",
  "運輸・物流",
  "エンタメ・メディア",
  "農業・水産",
  "旅行・観光",
  "NPO・団体",
  "その他",
];

type FormData = {
  companyName: string;
  industry: string;
  email: string;
};

type Props = {
  formData: FormData;
  onChange: (data: FormData) => void;
  onNext: () => void;
};

export default function StepForm({ formData, onChange, onNext }: Props) {
  const isValid =
    formData.companyName.trim() &&
    formData.industry &&
    formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-primary-dark mb-2">
        基本情報を入力
      </h2>
      <p className="text-gray-500 text-sm mb-8">
        診断結果のパーソナライズに使用します
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            会社名 / 屋号
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) =>
              onChange({ ...formData, companyName: e.target.value })
            }
            placeholder="例: 株式会社デザインラボ"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            業種
          </label>
          <select
            value={formData.industry}
            onChange={(e) =>
              onChange({ ...formData, industry: e.target.value })
            }
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm bg-white"
          >
            <option value="">業種を選択してください</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            メールアドレス
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              onChange({ ...formData, email: e.target.value })
            }
            placeholder="example@company.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
          />
          <p className="text-xs text-gray-400 mt-1.5">
            詳細レポートの送付に使用します
          </p>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="w-full bg-primary text-white py-3.5 rounded-xl font-semibold hover:bg-primary-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed mt-4"
        >
          次へ: ロゴをアップロード
        </button>
      </form>
    </motion.div>
  );
}
