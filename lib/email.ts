import type { DiagnosisResponse } from "./types";

export function buildReportHtml(
  result: DiagnosisResponse,
  companyName: string
): string {
  const scoreLabel = (score: number) =>
    score >= 80
      ? "優秀"
      : score >= 60
      ? "良好"
      : score >= 40
      ? "改善余地あり"
      : "要改善";

  return `
<!DOCTYPE html>
<html lang="ja">
<head><meta charset="UTF-8"></head>
<body style="font-family: 'Helvetica Neue', Arial, sans-serif; color: #1a202c; background: #f7fafc; margin: 0; padding: 0;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 16px; padding: 32px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
      <h1 style="color: #1a365d; font-size: 24px; margin-bottom: 8px;">ロゴ診断 詳細レポート</h1>
      <p style="color: #718096; font-size: 14px; margin-bottom: 24px;">${companyName} 様</p>

      <div style="text-align: center; padding: 24px; background: #f7fafc; border-radius: 12px; margin-bottom: 24px;">
        <p style="color: #718096; font-size: 14px; margin: 0 0 8px;">総合スコア</p>
        <p style="font-size: 48px; font-weight: bold; color: #3182ce; margin: 0;">${result.overallScore}<span style="font-size: 16px; color: #a0aec0;"> / 100</span></p>
        <p style="color: #718096; font-size: 14px; margin: 8px 0 0;">${scoreLabel(result.overallScore)}</p>
      </div>

      <h2 style="color: #1a365d; font-size: 18px; margin-bottom: 12px;">5軸スコア</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">視認性</td><td style="text-align: right; font-weight: bold; color: #3182ce;">${result.scores.visibility}点</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">独自性</td><td style="text-align: right; font-weight: bold; color: #3182ce;">${result.scores.uniqueness}点</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">業種適合性</td><td style="text-align: right; font-weight: bold; color: #3182ce;">${result.scores.industryFit}点</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">信頼感</td><td style="text-align: right; font-weight: bold; color: #3182ce;">${result.scores.trustworthiness}点</td></tr>
        <tr><td style="padding: 8px 0;">汎用性</td><td style="text-align: right; font-weight: bold; color: #3182ce;">${result.scores.versatility}点</td></tr>
      </table>

      <h2 style="color: #1a365d; font-size: 18px; margin-bottom: 12px;">詳細分析</h2>
      <p style="color: #4a5568; font-size: 14px; line-height: 1.8; margin-bottom: 24px;">${result.detailedAnalysis}</p>

      <h2 style="color: #1a365d; font-size: 18px; margin-bottom: 12px;">改善ポイント</h2>
      ${result.improvements
        .map(
          (imp, i) => `
        <div style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
          <p style="font-weight: bold; color: #1a365d; margin: 0 0 4px;">${i + 1}. ${imp.title}</p>
          <p style="color: #718096; font-size: 14px; margin: 0;">${imp.description}</p>
        </div>`
        )
        .join("")}

      <div style="margin-top: 32px; text-align: center;">
        <a href="https://example.com/contact" style="display: inline-block; background: #1a365d; color: white; padding: 14px 32px; border-radius: 12px; text-decoration: none; font-weight: bold;">無料相談を予約する</a>
      </div>
    </div>

    <p style="text-align: center; color: #a0aec0; font-size: 12px; margin-top: 24px;">&copy; 2026 ロゴ診断AI</p>
  </div>
</body>
</html>`;
}
