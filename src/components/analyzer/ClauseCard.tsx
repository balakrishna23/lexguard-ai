import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { ClauseResult } from '../../types';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';

interface ClauseCardProps {
  clause: ClauseResult;
  isExpanded: boolean;
  onToggle: () => void;
  onClick: () => void;
}

export const ClauseCard = ({ clause, isExpanded, onToggle, onClick }: ClauseCardProps) => {
  const riskStyles = {
    High: { border: 'border-l-red-500', icon: <AlertCircle className="w-4 h-4 text-red-500" />, badge: 'high' as const },
    Medium: { border: 'border-l-amber-500', icon: <AlertTriangle className="w-4 h-4 text-amber-500" />, badge: 'medium' as const },
    Low: { border: 'border-l-green-500', icon: <CheckCircle className="w-4 h-4 text-green-500" />, badge: 'low' as const },
  };

  const style = riskStyles[clause.riskLevel];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-white border border-slate-200 border-l-4 rounded-xl overflow-hidden transition-shadow hover:shadow-md",
        style.border
      )}
    >
      <div 
        className="p-4 cursor-pointer flex items-start justify-between gap-4"
        onClick={() => {
          onClick();
          onToggle();
        }}
      >
        <div className="space-y-1 flex-1">
          <div className="flex items-center gap-2">
            {style.icon}
            <h4 className="font-semibold text-slate-900 text-sm">{clause.title}</h4>
            <Badge variant={style.badge}>{clause.riskLevel}</Badge>
          </div>
          <p className="text-xs text-slate-500 line-clamp-1 italic">"{clause.snippet}"</p>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-100"
          >
            <div className="p-4 space-y-4 text-sm">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Original Text</span>
                <p className="p-3 bg-slate-50 rounded-lg text-slate-700 leading-relaxed border border-slate-100">
                  {clause.originalText}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Risk Reasoning</span>
                <p className="text-slate-600 leading-relaxed">
                  {clause.reasoning}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-600">Suggested Redline</span>
                <div className="p-3 bg-green-50 rounded-lg text-green-800 leading-relaxed border border-green-100 border-l-4 border-l-green-500">
                  {clause.suggestedRedline}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
