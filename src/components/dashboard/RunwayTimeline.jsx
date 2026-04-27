import { formatRunwayText, formatDate, formatINR } from '../../utils/formatCurrency';

export default function RunwayTimeline({ state }) {
  const { runwayDays, runwayMonths, runwayEndDate, dailyBurn, weeklyBurn, totalBurn, accentColor } = state;

  const widthPercent = Math.min(100, Math.max(0, (runwayMonths / 24) * 100));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-4xl font-mono font-bold tracking-tight mb-2 uppercase" style={{ color: accentColor }}>
          {runwayDays === Infinity ? 'INFINITE RUNWAY' : `${Math.floor(runwayDays)} DAYS · ${formatRunwayText(runwayMonths)}`}
        </h1>
        <p className="text-[var(--text-secondary)] font-mono text-sm uppercase tracking-wider">
          {runwayEndDate ? `Runway ends ${formatDate(runwayEndDate)}` : 'Profitable'}
        </p>
      </div>

      <div className="relative h-2 w-full bg-[var(--bg-elevated)] rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-300"
          style={{ width: `${widthPercent}%`, backgroundColor: accentColor }}
        />
        {[3, 6, 12, 18].map(m => (
          <div 
            key={m} 
            className="absolute top-0 h-full w-[2px] bg-[var(--bg-base)]"
            style={{ left: `${(m / 24) * 100}%` }}
          />
        ))}
      </div>

      <div className="flex gap-4">
        {[
          { label: 'Monthly', value: formatINR(totalBurn) },
          { label: 'Weekly', value: formatINR(weeklyBurn) },
          { label: 'Daily', value: formatINR(dailyBurn) }
        ].map(stat => (
          <div key={stat.label} className="flex-1 bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-lg p-4 flex flex-col gap-1 items-center justify-center">
            <span className="text-[11px] uppercase text-[var(--text-secondary)] font-mono">{stat.label}</span>
            <span className="font-mono text-lg font-semibold">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
