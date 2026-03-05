export function buildDiagnosisPrompt(companyName: string, industry: string) {
  return `あなたはロゴデザインの専門家です。アップロードされたロゴ画像を分析し、以下のJSON形式で診断結果を返してください。

## 企業情報
- 会社名: ${companyName}
- 業種: ${industry}

## 評価基準（各0〜100点）
1. **視認性 (visibility)**: 読みやすさ、認識しやすさ、小さなサイズでも判別できるか
2. **独自性 (uniqueness)**: 他社との差別化、記憶に残るデザインか
3. **業種適合性 (industryFit)**: ${industry}業界のイメージに合っているか
4. **信頼感 (trustworthiness)**: プロフェッショナルで信頼できる印象を与えるか
5. **汎用性 (versatility)**: 様々なサイズ・媒体（名刺、Web、看板等）で使いやすいか

## ブランド印象分析
以下の4つの軸で、-100〜100の値で評価:
- 先進的(-100) ⇔ 伝統的(100)
- 親しみやすい(-100) ⇔ 格式高い(100)
- シンプル(-100) ⇔ 装飾的(100)
- 力強い(-100) ⇔ 繊細(100)

## 出力JSON形式
以下のJSON形式**のみ**を出力してください。説明文は不要です。

{
  "overallScore": 75,
  "scores": {
    "visibility": 80,
    "uniqueness": 70,
    "industryFit": 75,
    "trustworthiness": 80,
    "versatility": 70
  },
  "brandAxes": [
    {"labelLeft": "先進的", "labelRight": "伝統的", "value": -20},
    {"labelLeft": "親しみやすい", "labelRight": "格式高い", "value": 30},
    {"labelLeft": "シンプル", "labelRight": "装飾的", "value": -40},
    {"labelLeft": "力強い", "labelRight": "繊細", "value": 10}
  ],
  "improvements": [
    {"title": "改善点のタイトル", "description": "具体的な改善の説明"},
    {"title": "改善点のタイトル", "description": "具体的な改善の説明"},
    {"title": "改善点のタイトル", "description": "具体的な改善の説明"}
  ],
  "summary": "ロゴの総合的な評価を2-3文で記述",
  "detailedAnalysis": "より詳細な分析。各評価軸についての詳しい解説と改善のためのアクションプランを含む。500文字程度。",
  "suggestedServices": [
    {"name": "サービス名", "description": "サービスの説明", "priceRange": "¥XX,XXX〜"}
  ]
}

## サービス提案のルール
- overallScoreが60未満の場合: ロゴリニューアル(¥150,000〜)を最優先で提案
- overallScoreが60-80の場合: ロゴブラッシュアップ(¥80,000〜)を提案
- 常に「Webサイト制作」(¥300,000〜)と「名刺・販促物デザイン」(¥50,000〜)も候補として検討
- 業種に応じて適切なサービスを2-3個提案`;
}
