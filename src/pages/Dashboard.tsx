import { useEffect } from 'react';
import { useAnalysisStore } from '../store/analysisStore';
import { useAuthStore } from '../store/authStore';
import { UploadZone } from '../components/upload/UploadZone';
import { RoleSelector } from '../components/upload/RoleSelector';
import { Shield, History, Clock, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { role, setRole, startAnalysis, isLoading, loadingStep, error, recentAnalyses, fetchRecentAnalyses } = useAnalysisStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchRecentAnalyses();
  }, [user]);

  const handleFileSelect = async (file: File) => {
    const success = await startAnalysis(file, '', role);
    if (success) {
      navigate('/analyzer');
    }
  };

  const handleTextSubmit = async (text: string) => {
    const success = await startAnalysis(null, text, role);
    if (success) {
      navigate('/analyzer');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white border-b border-slate-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Shield className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">LexGuard</span>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{user.email?.split('@')[0]}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Free Plan</p>
                </div>
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                  {user.email?.[0].toUpperCase()}
                </div>
              </div>
            ) : (
              <button onClick={() => navigate('/auth')} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Sign In</button>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-serif font-bold text-slate-900">New Analysis</h1>
              <p className="text-slate-500">Configure your perspective and upload a contract to begin.</p>
            </div>

            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">1. Select Your Role</h3>
              <RoleSelector selectedRole={role} onChange={setRole} />
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">2. Upload Document</h3>
              <UploadZone onFileSelect={handleFileSelect} onTextSubmit={handleTextSubmit} />
              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}
            </section>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <History className="w-3 h-3" /> Recent Analyses
                </h3>
                <button className="text-xs text-indigo-600 font-semibold hover:underline">View All</button>
              </div>

              <div className="space-y-3">
                {recentAnalyses.length > 0 ? (
                  recentAnalyses.map((analysis) => (
                    <div key={analysis.id}>
                      <Card className="p-4 hover:border-indigo-200 transition-colors cursor-pointer group">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <h4 className="font-semibold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
                              {analysis.file_name}
                            </h4>
                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                              <Clock className="w-3 h-3" />
                              {new Date(analysis.created_at).toLocaleDateString()}
                            </div>
                          </div>
                          <Badge variant={analysis.overall_score >= 70 ? 'high' : analysis.overall_score >= 40 ? 'medium' : 'low'}>
                            {analysis.overall_score}
                          </Badge>
                        </div>
                      </Card>
                    </div>
                  ))
                ) : (
                  <div className="p-12 border-2 border-dashed border-slate-200 rounded-2xl text-center">
                    <p className="text-sm text-slate-400 italic">No recent analyses found.</p>
                  </div>
                )}
              </div>
            </div>

            <Card className="p-6 bg-indigo-600 text-white border-none shadow-indigo-200 shadow-lg">
              <h3 className="text-lg font-bold mb-2">Upgrade to Pro</h3>
              <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                Get unlimited analyses, custom redline templates, and priority AI processing.
              </p>
              <button className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                View Pricing <ChevronRight className="w-4 h-4" />
              </button>
            </Card>
          </div>
        </div>
      </main>

      {isLoading && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-4 max-w-xs w-full">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
            <div className="text-center">
              <h3 className="font-bold text-slate-900">Analyzing...</h3>
              <p className="text-sm text-slate-500">{loadingStep}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
