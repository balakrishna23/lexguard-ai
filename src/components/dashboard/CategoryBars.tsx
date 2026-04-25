import { motion } from 'motion/react';
import { CategoryScores } from '../../types';

interface CategoryBarsProps {
  categories: CategoryScores;
}

export const CategoryBars = ({ categories }: CategoryBarsProps) => {
  const items = [
    { label: 'Liability', value: categories.liability, key: 'liability' },
    { label: 'Indemnification', value: categories.indemnification, key: 'indemnification' },
    { label: 'Data Privacy', value: categories.dataPrivacy, key: 'dataPrivacy' },
    { label: 'Termination', value: categories.termination, key: 'termination' },
  ];

  const getColor = (val: number) => {
    if (val >= 70) return 'bg-red-500';
    if (val >= 40) return 'bg-amber-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.key} className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-600">{item.label}</span>
            <span className="text-slate-900">{item.value}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${item.value}%` }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className={`h-full rounded-full ${getColor(item.value)}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
