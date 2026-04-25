export interface CategoryScores {
  liability: number;
  indemnification: number;
  dataPrivacy: number;
  termination: number;
}

export function calculateRiskScore(categories: CategoryScores): number {
  const weights = {
    liability: 0.35,
    indemnification: 0.30,
    dataPrivacy: 0.20,
    termination: 0.15,
  };
  return Math.round(
    categories.liability * weights.liability +
      categories.indemnification * weights.indemnification +
      categories.dataPrivacy * weights.dataPrivacy +
      categories.termination * weights.termination
  );
}
