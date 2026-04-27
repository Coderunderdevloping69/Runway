import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

export default function AIAdvisor({ state, advisor }) {
  const { response, isLoading, getAdvice } = advisor;
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const requestAdvice = (customTrigger) => {
    getAdvice({
      cashRemaining: state.cash,
      monthlyBurn: state.totalBurn,
      runwayMonths: state.runwayMonths,
      runwayEndDate: state.runwayEndDate ? state.runwayEndDate.toDateString() : 'Never',
      teamSize: state.team.length,
      score: state.healthScore,
      burnBreakdownString: state.burnCategories.map(c => `${c.name}: ₹${c.amount}`).join(', '),
      triggerReason: customTrigger || 'Manual refresh requested'
    });
    setLastUpdated(new Date());
  };

  const followUps = [
    "Should I cut my largest expense?",
    "When should I start fundraising?",
    "What's my default alive date?"
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">BOARD ADVISOR</label>
        <button onClick={() => requestAdvice()} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" disabled={isLoading}>
          <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-xl p-5 border-l-4" style={{ borderLeftColor: state.accentColor }}>
        {isLoading ? (
          <div className="flex gap-1 items-center h-[100px] text-[var(--text-muted)]">
            <span className="animate-bounce">.</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
            <span className="ml-2 text-sm">Thinking...</span>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.7] text-[var(--text-primary)]">
              {response || "Click refresh to get board advice based on your current metrics."}
            </p>
            <div className="flex justify-between items-center pt-4 border-t border-[var(--bg-border)]">
              <span className="text-xs text-[var(--text-secondary)]">Updated {lastUpdated.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              <span className="text-xs italic text-[var(--text-muted)]">— Your Board</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 mt-2">
        {followUps.map(q => (
          <button 
            key={q}
            onClick={() => requestAdvice(q)}
            disabled={isLoading}
            className="text-left text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-full px-3 py-1.5 hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors w-max disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
