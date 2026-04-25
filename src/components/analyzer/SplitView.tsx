import { useState } from 'react';
import { useAnalysisStore } from '../../store/analysisStore';
import { PDFViewer } from './PDFViewer';
import { ClauseCard } from './ClauseCard';
import { RiskGauge } from '../dashboard/RiskGauge';
import { CategoryBars } from '../dashboard/CategoryBars';
import { Badge } from '../ui/Badge';
import { AlertCircle, FileText, Download, Share2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const SplitView = () => {
  const { currentAnalysis, selectedClauseId, selectClause } = useAnalysisStore();
  const [expandedClauseId, setExpandedClauseId] = useState<string | null>(null);

  if (!currentAnalysis) return null;

  const sortedClauses = [...currentAnalysis.clauses].sort((a, b) => {
    const priority = { High: 0, Medium: 1, Low: 2 };
    return priority[a.riskLevel] - priority[b.riskLevel];
  });

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Left Panel: Document Viewer */}
      <div className="w-[55%] h-full p-4 border-r border-slate-200 bg-slate-50">
        <PDFViewer 
          file={null} 
          highlightY={selectedClauseId ? 150 : undefined} 
          highlightPage={1}
        />
      </div>

      {/* Right Panel: Analysis Results */}
      <div className="w-[45%] h-full overflow-y-auto bg-white">
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-serif font-bold text-slate-900">Analysis Report</h2>
                <Badge variant="neutral" className="capitalize">{currentAnalysis.role}</Badge>
              </div>
              <p className="text-slate-500 text-sm flex items-center gap-1">
                <FileText className="w-4 h-4" /> {currentAnalysis.fileName}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download className="w-4 h-4" /></Button>
              <Button variant="outline" size="sm"><Share2 className="w-4 h-4" /></Button>
            </div>
          </div>

          <div className="flex gap-8 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <RiskGauge score={currentAnalysis.overallScore} size="lg" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 text-red-600 font-bold">
                <AlertCircle className="w-5 h-5" />
                <span className="uppercase tracking-wider text-sm">{currentAnalysis.verdict}</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {currentAnalysis.description}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Risk Categories</h3>
            <CategoryBars categories={currentAnalysis.categories} />
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Flagged Clauses</h3>
              <span className="text-xs text-slate-400">{currentAnalysis.clauses.length} items</span>
            </div>
            <div className="space-y-3">
              {sortedClauses.map((clause) => (
                <div key={clause.id}>
                  <ClauseCard
                    clause={clause}
                    isExpanded={expandedClauseId === clause.id}
                    onToggle={() => setExpandedClauseId(expandedClauseId === clause.id ? null : clause.id)}
                    onClick={() => selectClause(clause.id)}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
