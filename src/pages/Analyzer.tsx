import { useAnalysisStore } from '../store/analysisStore';
import { SplitView } from '../components/analyzer/SplitView';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const Analyzer = () => {
  const { currentAnalysis, clearAnalysis } = useAnalysisStore();
  const navigate = useNavigate();

  if (!currentAnalysis) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
          <Shield className="w-10 h-10 text-slate-300" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-serif font-bold text-slate-900">No Analysis Found</h2>
          <p className="text-slate-500 max-w-xs">You haven't analyzed a contract yet. Head back to the dashboard to begin.</p>
        </div>
        <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="h-16 border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              clearAnalysis();
              navigate('/dashboard');
            }}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <Shield className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-serif font-bold tracking-tight">LexGuard</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">Export PDF</Button>
          <Button size="sm">Save Analysis</Button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <SplitView />
      </main>
    </div>
  );
};
