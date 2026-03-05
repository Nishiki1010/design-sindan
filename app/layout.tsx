import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ロゴ診断AI - あなたのロゴを無料でプロが診断",
  description:
    "AIがあなたの会社のロゴをプロの視点で診断。視認性・独自性・業種適合性・信頼感・汎用性の5軸で分析し、改善ポイントをご提案します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
