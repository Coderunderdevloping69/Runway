import { formatNumber } from '../../utils/formatCurrency';

const BENCHMARKS = {
  salaries: 60,
  infrastructure: 15,
  marketing: 15,
  office: 5,
  misc: 5
};

export default function CategoryBreakdown({ state }) {
  const { burnCategories, totalBurn } = state;

  return (
    <div className="flex flex-col gap-4">
      <label className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">CATEGORY BREAKDOWN</label>
      
      <div className="flex flex-col gap-3">
        {burnCategories.map(cat => {
          const percent = totalBurn > 0 ? (cat.amount / totalBurn) * 100 : 0;
          const benchmark = BENCHMARKS[cat.name.toLowerCase()] || 10;
          
          let colorClass = 'bg-[var(--text-muted)]';
          if (percent > 50) colorClass = 'bg-[var(--accent-danger)]';
          else if (percent >= 30) colorClass = 'bg-[var(--accent-warning)]';

          return (
            <div key={cat.id} className="flex flex-col gap-1 group relative">
              <div className="flex justify-between items-end mb-1 flex-wrap gap-2">
                <span className="text-xs sm:text-sm">{cat.name}</span>
                <span className="text-[10px] sm:text-xs font-mono text-[var(--text-secondary)]">₹{formatNumber(cat.amount)} ({percent.toFixed(1)}%)</span>
              </div>
              <div className="relative h-2 w-full bg-[var(--bg-elevated)] rounded-full">
                <div className={`h-full rounded-full transition-all duration-300 ${colorClass}`} style={{ width: `${percent}%` }} />
                
                {/* Benchmark dot */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-[3px] h-3 bg-white rounded-full z-10 opacity-70"
                  style={{ left: `${benchmark}%` }}
                />
              </div>
              
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--bg-surface)] border border-[var(--bg-border)] px-2 py-1 rounded text-[9px] sm:text-[10px] font-mono whitespace-nowrap z-20 pointer-events-none">
                ₹{formatNumber(cat.amount)}/mo · {percent.toFixed(1)}% of burn · Benchmark: {benchmark}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
