import { create } from 'zustand';
import mammoth from 'mammoth';
import { AnalysisResult, Role } from '../types';
import { analyzeContract } from '../lib/groq';
import { supabase } from '../lib/supabaseClient';
import { extractTextFromPDF } from '../utils/pdfExtract';

interface AnalysisState {
  currentAnalysis: AnalysisResult | null;
  isLoading: boolean;
  loadingStep: string;
  error: string | null;
  selectedClauseId: string | null;
  role: Role;
  recentAnalyses: any[];
  
  setRole: (role: Role) => void;
  startAnalysis: (file: File | null, text: string, role: Role) => Promise<boolean>;
  selectClause: (id: string | null) => void;
  clearAnalysis: () => void;
  fetchRecentAnalyses: () => Promise<void>;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  currentAnalysis: null,
  isLoading: false,
  loadingStep: '',
  error: null,
  selectedClauseId: null,
  role: 'customer',
  recentAnalyses: [],

  setRole: (role) => set({ role }),

  startAnalysis: async (file, text, role) => {
    set({ isLoading: true, error: null, loadingStep: 'Extracting text...' });
    
    try {
      let contractText = text.trim();

      if (file) {
        if (file.type === 'application/pdf') {
          contractText = await extractTextFromPDF(file);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          const arrayBuffer = await file.arrayBuffer();
          const extracted = await mammoth.extractRawText({ arrayBuffer });
          contractText = extracted.value;
        } else if (file.type === 'text/plain') {
          contractText = await file.text();
        } else {
          throw new Error('Unsupported file type');
        }
      }

      set({ loadingStep: 'AI Analysis in progress...' });

      if (!contractText) {
        throw new Error('No contract text provided');
      }

      const analysis = await analyzeContract(contractText, role);
      const fileName = file?.name || analysis.fileName || 'Pasted Text';

      const result: AnalysisResult = {
        ...analysis,
        fileName,
      };

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from('analyses')
          .insert({
            user_id: user.id,
            file_name: fileName,
            contract_text: contractText,
            role: result.role,
            overall_score: result.overallScore,
            verdict: result.verdict,
            description: result.description,
            category_scores: result.categories,
            clauses: result.clauses,
          })
          .select('id, created_at')
          .single();

        if (error) {
          throw error;
        }

        result.id = data.id;
        result.createdAt = data.created_at;
      }

      set({ currentAnalysis: result, isLoading: false, loadingStep: '' });
      return true;
    } catch (err: any) {
      set({ 
        error: err.message || 'Failed to analyze contract', 
        isLoading: false, 
        loadingStep: '' 
      });
      return false;
    }
  },

  selectClause: (id) => set({ selectedClauseId: id }),

  clearAnalysis: () => set({ currentAnalysis: null, selectedClauseId: null }),

  fetchRecentAnalyses: async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        set({ recentAnalyses: [] });
        return;
      }

      const { data, error } = await supabase
        .from('analyses')
        .select('id, file_name, overall_score, verdict, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        throw error;
      }

      set({ recentAnalyses: data ?? [] });
    } catch (err) {
      console.error('Failed to fetch recent analyses', err);
    }
  }
}));
