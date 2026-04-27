import { useState, useEffect } from 'react';

export default function CashInput({ state }) {
  const { cash, setCash, runwayMonths } = state;
  const [localValue, setLocalValue] = useState(cash.toString());

  useEffect(() => {
    setLocalValue(cash.toString());
  }, [cash]);

  const handleBlur = () => {
    const parsed = parseInt(localValue.replace(/[^0-9]/g, ''), 10) || 0;
    setCash(parsed);
    setLocalValue(parsed.toString());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleBlur();
  };

  const statusColor = runwayMonths > 6 ? 'var(--accent-success)' : runwayMonths > 3 ? 'var(--accent-warning)' : 'var(--accent-danger)';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">TOTAL CASH ON HAND</label>
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }} />
      </div>
      <div className="flex items-center gap-2 border border-[var(--bg-border)] rounded-md px-3 py-2 bg-[var(--bg-base)] focus-within:border-[var(--accent)] transition-colors">
        <span className="text-[var(--text-muted)] font-mono text-xl">₹</span>
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none outline-none font-mono text-[32px] font-medium w-full min-w-0"
        />
      </div>
    </div>
  );
}
