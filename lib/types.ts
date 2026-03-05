export type DiagnosisScores = {
  visibility: number;
  uniqueness: number;
  industryFit: number;
  trustworthiness: number;
  versatility: number;
};

export type BrandAxisItem = {
  labelLeft: string;
  labelRight: string;
  value: number; // -100 to 100
};

export type Improvement = {
  title: string;
  description: string;
};

export type SuggestedService = {
  name: string;
  description: string;
  priceRange: string;
};

export type DiagnosisResponse = {
  overallScore: number;
  scores: DiagnosisScores;
  brandAxes: BrandAxisItem[];
  improvements: Improvement[];
  summary: string;
  detailedAnalysis: string;
  suggestedServices: SuggestedService[];
};
