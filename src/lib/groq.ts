import { AnalysisResult, Role } from '../types';

export async function analyzeContract(contractText: string, role: Role): Promise<AnalysisResult> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: contractText,
      role,
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || 'Contract analysis failed');
  }

  return {
    ...data,
    id: data?.id || crypto.randomUUID(),
    fileName: data?.fileName || 'Pasted Text',
    role: data?.role || role,
    createdAt: data?.createdAt || new Date().toISOString(),
  };
}

export async function analyzeSBOM(sbomContent: string) {
  void sbomContent;
  throw new Error('SBOM analysis is not available through the local /api/analyze route yet.');
}
