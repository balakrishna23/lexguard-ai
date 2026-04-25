export type Role = 'customer' | 'vendor';
export type RiskLevel = 'High' | 'Medium' | 'Low';

export interface ClauseResult {
  id: string;
  title: string;
  snippet: string;
  riskLevel: RiskLevel;
  reasoning: string;
  originalText: string;
  suggestedRedline: string;
  pageNumber?: number;
  positionY?: number;
}

export interface CategoryScores {
  liability: number;
  indemnification: number;
  dataPrivacy: number;
  termination: number;
}

export interface AnalysisResult {
  id: string;
  fileName?: string;
  role: Role;
  overallScore: number;
  verdict: string;
  description: string;
  categories: CategoryScores;
  clauses: ClauseResult[];
  createdAt: string;
}
