import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">
            まずは無料で診断してみませんか?
          </h2>
          <p className="text-gray-500 mb-8">
            ロゴは企業の顔。プロの視点で改善ポイントを発見しましょう。
          </p>
          <Link
            href="/diagnose"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-light transition-colors shadow-lg shadow-primary/25"
          >
            無料でロゴ診断する
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-surface border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
          <p>&copy; 2026 ロゴ診断AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
