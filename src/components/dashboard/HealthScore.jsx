import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function HealthScore({ state }) {
  const { healthScore, healthLabel, accentColor } = state;
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const stepTime = Math.abs(Math.floor(duration / healthScore));
    
    if (healthScore === 0) {
      setDisplayScore(0);
      return;
    }

    const timer = setInterval(() => {
      start += 1;
      setDisplayScore(start);
      if (start >= healthScore) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [healthScore]);

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (healthScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-2xl relative w-full sm:w-[200px] md:w-[240px] lg:w-[280px]">
      <div className="relative w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] md:w-[160px] md:h-[160px] lg:w-[200px] lg:h-[200px] flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="var(--bg-border)"
            strokeWidth="4"
            fill="none"
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke={accentColor}
            strokeWidth="4"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <span className="font-mono font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl" style={{ color: accentColor }}>
          {displayScore}
        </span>
      </div>
      <div className="mt-4 sm:mt-6 flex flex-col items-center gap-1">
        <span className="text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-widest text-[var(--text-secondary)] font-mono">HEALTH SCORE</span>
        <span className="font-mono font-bold tracking-widest text-xs sm:text-sm" style={{ color: accentColor }}>{healthLabel}</span>
      </div>
    </div>
  );
}
