import { formatNumber } from '../../utils/formatCurrency';

export default function ScenarioModeler({ state }) {
  const { scenarios, setScenarios, scenarioRunway, runwayMonths } = state;

  const updateScenario = (field, value) => {
    setScenarios(s => ({ ...s, [field]: value }));
  };

  const resetScenarios = () => {
    setScenarios({ burnReduction: 0, burnIncrease: 0, funding: 0, mrr: 0 });
  };

  const diff = scenarioRunway.diffMonths;
  const hasDiff = diff !== 0 && diff !== Infinity && !isNaN(diff);
  const diffSign = diff > 0 ? '+' : '';
  const diffColorClass = diff > 0 ? 'bg-[var(--accent-success)]/20 text-[var(--accent-success)]' : 'bg-[var(--accent-danger)]/20 text-[var(--accent-danger)]';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
        <label className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">SCENARIO MODELING</label>
        <button onClick={resetScenarios} className="text-[9px] sm:text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">Reset Scenarios</button>
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-xl p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
        
        <div className="flex items-center gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-xs sm:text-sm">Reduce burn by {scenarios.burnReduction}%</span>
            <input 
              type="range" min="0" max="50" step="1" 
              value={scenarios.burnReduction} 
              onChange={(e) => updateScenario('burnReduction', parseInt(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-xs sm:text-sm">Increase burn by {scenarios.burnIncrease}%</span>
            <input 
              type="range" min="0" max="30" step="1" 
              value={scenarios.burnIncrease} 
              onChange={(e) => updateScenario('burnIncrease', parseInt(e.target.value))}
              className="w-full accent-[var(--accent-danger)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-xs sm:text-sm">One-time funding</span>
            <div className="flex items-center gap-2 border border-[var(--bg-border)] rounded px-2 py-1 bg-[var(--bg-base)] focus-within:border-[var(--accent)]">
              <span className="text-[var(--text-muted)] font-mono text-xs">₹</span>
              <input
                type="number"
                value={scenarios.funding || ''}
                onChange={(e) => updateScenario('funding', parseInt(e.target.value) || 0)}
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-xs sm:text-sm">Monthly revenue (MRR)</span>
            <div className="flex items-center gap-2 border border-[var(--bg-border)] rounded px-2 py-1 bg-[var(--bg-base)] focus-within:border-[var(--accent)]">
              <span className="text-[var(--text-muted)] font-mono text-xs">₹</span>
              <input
                type="number"
                value={scenarios.mrr || ''}
                onChange={(e) => updateScenario('mrr', parseInt(e.target.value) || 0)}
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm"
              />
            </div>
          </div>
        </div>

        {hasDiff && (
          <div className="mt-2 pt-4 border-t border-[var(--bg-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <span className="text-xs sm:text-sm">Scenario Runway:</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-base sm:text-lg">{scenarioRunway.runwayMonths === Infinity ? 'Infinite' : scenarioRunway.runwayMonths.toFixed(1) + 'mo'}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] sm:text-xs font-mono font-medium ${diffColorClass}`}>
                {diffSign}{diff.toFixed(1)}mo
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
