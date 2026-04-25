import { motion } from 'motion/react';

interface RiskGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskGauge = ({ score, size = 'md' }: RiskGaugeProps) => {
  const dimensions = {
    sm: { size: 60, stroke: 4, fontSize: 'text-sm' },
    md: { size: 80, stroke: 6, fontSize: 'text-lg' },
    lg: { size: 120, stroke: 8, fontSize: 'text-2xl' },
  };

  const { size: s, stroke, fontSize } = dimensions[size];
  const radius = (s - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 70) return '#EF4444'; // red-500
    if (s >= 40) return '#F59E0B'; // amber-500
    return '#22C55E'; // green-500
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: s, height: s }}>
      <svg width={s} height={s} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={s / 2}
          cy={s / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={stroke}
          fill="transparent"
        />
        {/* Progress circle */}
        <motion.circle
          cx={s / 2}
          cy={s / 2}
          r={radius}
          stroke={getColor(score)}
          strokeWidth={stroke}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-mono font-bold text-slate-900 ${fontSize}`}>{score}</span>
        {size === 'lg' && <span className="text-[10px] text-slate-400 uppercase font-semibold">/ 100</span>}
      </div>
    </div>
  );
};
