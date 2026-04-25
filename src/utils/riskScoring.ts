import { CategoryScores } from '../types';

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

export function getRiskColor(score: number): string {
  if (score >= 70) return 'text-red-600';
  if (score >= 40) return 'text-amber-500';
  return 'text-green-600';
}

export function getRiskBg(score: number): string {
  if (score >= 70) return 'bg-red-50 border-red-200';
  if (score >= 40) return 'bg-amber-50 border-amber-200';
  return 'bg-green-50 border-green-200';
}
