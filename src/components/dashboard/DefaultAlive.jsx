import React, { useState, useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { HelpCircle } from 'lucide-react';
import { calculateDefaultAlive, formatBreakevenDate } from '../../utils/defaultAlive';
import { formatINR, formatCompact } from '../../utils/formatCurrency';

export default function DefaultAlive({ state }) {
  const [mrr, setMrr] = useState(0);
  const [growthRate, setGrowthRate] = useState(10);
  
  const { cash, totalBurn, runwayMonths } = state;

  const result = useMemo(() => {
    return calculateDefaultAlive({
      cash,
      monthlyBurn: totalBurn,
      currentMRR: mrr,
      monthlyGrowthRate: growthRate / 100
    });
  }, [cash, totalBurn, mrr, growthRate]);

  // Binary search for minimum required growth rate
  const requiredGrowth = useMemo(() => {
    if (mrr <= 0 || totalBurn <= 0) return null;
    let low = 0;
    let high = 100;
    let best = null;
    
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      const testResult = calculateDefaultAlive({
        cash,
        monthlyBurn: totalBurn,
        currentMRR: mrr,
        monthlyGrowthRate: mid / 100
      });
      
      if (testResult.status === 'DEFAULT_ALIVE') {
        best = mid;
        high = mid; // try to find a lower one
      } else {
        low = mid;
      }
    }
    return best;
  }, [cash, totalBurn, mrr]);

  const timelineData = result.timeline?.map(t => ({
    month: t.month,
    mrr: t.mrr,
    burn: totalBurn
  })) || [];

  return (
    <div className="w-full bg-[var(--bg-surface)] p-4 sm:p-6 rounded-xl border border-[var(--bg-border)] flex flex-col gap-4 sm:gap-6">
      
      {/* Header */}
      <div className="flex items-center gap-2">
        <h3 className="font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-[var(--text-muted)]">Default Alive?</h3>
        <div className="group relative cursor-help">
          <HelpCircle className="w-4 h-4 text-[var(--text-muted)]" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-3 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded-lg text-xs text-[var(--text-secondary)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 shadow-xl pointer-events-none">
            Paul Graham concept: Will you reach profitability before your cash hits zero, assuming revenue grows?
          </div>
        </div>
      </div>

      {/* Inputs */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <label className="font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-[var(--text-muted)]">Current MRR</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] font-mono text-sm">₹</span>
            <input 
              type="number" 
              value={mrr}
              onChange={(e) => setMrr(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full bg-transparent border border-[var(--bg-border)] rounded-md py-2 pl-8 pr-3 font-mono text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors"
              placeholder="0"
            />
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <label className="font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-[var(--text-muted)]">Monthly Growth Rate</label>
          <div className="relative">
            <input 
              type="number" 
              value={growthRate}
              min="0"
              max="100"
              step="0.5"
              onChange={(e) => setGrowthRate(Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-full bg-transparent border border-[var(--bg-border)] rounded-md py-2 pl-3 pr-8 font-mono text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors"
              placeholder="10"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] font-mono text-sm">%</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-2 flex flex-col gap-2">
        {mrr === 0 ? (
          <div className="py-4">
            <h4 className="font-mono text-lg sm:text-xl md:text-2xl font-bold text-[var(--text-muted)]">ENTER MRR TO CHECK</h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">Add current revenue to calculate default alive status</p>
          </div>
        ) : result.status === 'PROFITABLE' ? (
          <div className="py-4">
            <h4 className="font-mono text-lg sm:text-xl md:text-2xl font-bold text-[var(--accent-success)]">PROFITABLE ✓</h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">You are already default alive.</p>
          </div>
        ) : result.status === 'DEFAULT_ALIVE' ? (
          <div className="py-2">
            <h4 className="font-mono text-lg sm:text-xl md:text-2xl font-bold text-[var(--accent-success)]">DEFAULT ALIVE ✓</h4>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] mt-2">
              You reach profitability in <span className="font-medium text-[var(--accent)]">{result.monthsToBreakeven} months</span>
            </p>
            <div className="flex flex-col gap-1 mt-3">
              <span className="text-xs sm:text-sm text-[var(--text-secondary)]">Breakeven: {formatBreakevenDate(result.breakEvenDate)}</span>
              <span className="text-xs sm:text-sm text-[var(--text-secondary)]">Cash remaining at breakeven: ₹{formatCompact(result.cashAtBreakeven)} still in bank</span>
            </div>
            
            {/* Progress bar visual */}
            <div className="w-full h-[6px] bg-[var(--bg-border)] rounded-full mt-4 relative overflow-hidden flex">
              <div 
                className="h-full bg-[var(--accent-success)]" 
                style={{ width: `${Math.min(100, (result.monthsToBreakeven / Math.max(1, runwayMonths)) * 100)}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-sm"
                style={{ left: `calc(${Math.min(100, (result.monthsToBreakeven / Math.max(1, runwayMonths)) * 100)}% - 4px)` }}
              />
            </div>
            <div className="flex justify-between mt-2 font-mono text-[8px] sm:text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
              <span>Today</span>
              <span>Breakeven</span>
              {result.monthsToBreakeven < runwayMonths && <span>Runway End</span>}
            </div>
          </div>
        ) : (
          <div className="py-2">
            <h4 className="font-mono text-lg sm:text-xl md:text-2xl font-bold text-[var(--accent-danger)]">DEFAULT DEAD ✗</h4>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] mt-2">
              You run out of money before reaching profitability.
            </p>
            <div className="flex flex-col gap-1 mt-3">
              <span className="text-xs sm:text-sm text-[var(--text-secondary)]">MRR at death: ₹{formatCompact(result.mrrAtDeath)} · Still ₹{formatCompact(result.gapAtDeath)}/mo short of breakeven</span>
            </div>
            {requiredGrowth && (
              <p className="text-sm text-[var(--text-muted)] mt-3">
                You need <span className="text-[var(--text-primary)] font-medium">{requiredGrowth.toFixed(1)}%</span> monthly growth to become default alive
              </p>
            )}
          </div>
        )}
      </div>

      {/* Back Calculation */}
      {mrr > 0 && requiredGrowth && result.status === 'DEFAULT_ALIVE' && (
        <p className="text-[12px] text-[var(--text-muted)] pt-2 border-t border-[var(--bg-border)]">
          Minimum growth needed to be default alive: {requiredGrowth.toFixed(1)}%/mo
        </p>
      )}

      {/* Mini Chart */}
      {mrr > 0 && timelineData.length > 0 && result.status === 'DEFAULT_ALIVE' && (
        <div className="h-[80px] w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-success)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--accent-success)" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="mrr" 
                stroke="var(--accent-success)" 
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMrr)"
                isAnimationActive={false}
              />
              <Area 
                type="step" 
                dataKey="burn" 
                stroke="var(--accent-danger)" 
                strokeWidth={1}
                strokeDasharray="4 4"
                fill="none"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );
}
