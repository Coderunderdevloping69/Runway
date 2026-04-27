import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { formatNumber } from '../../utils/formatCurrency';

export default function BurnBreakdown({ state }) {
  const { burnCategories, setBurnCategories, totalBurn } = state;

  const updateCategory = (id, field, value) => {
    setBurnCategories(cats => cats.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const removeCategory = (id) => {
    setBurnCategories(cats => cats.filter(c => c.id !== id));
  };

  const addCategory = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setBurnCategories(cats => [...cats, { id: newId, name: 'New Category', amount: 0 }]);
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">MONTHLY BURN RATE</label>
      
      <div className="flex flex-col gap-3">
        {burnCategories.map(cat => {
          const isSalaries = cat.name.toLowerCase() === 'salaries';
          const percent = totalBurn > 0 ? (cat.amount / totalBurn) * 100 : 0;
          
          return (
            <div key={cat.id} className="flex flex-col gap-1 group">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={cat.name}
                  onChange={(e) => updateCategory(cat.id, 'name', e.target.value)}
                  disabled={isSalaries}
                  className="flex-1 bg-transparent border-none outline-none text-sm font-medium focus:text-[var(--accent)] disabled:opacity-50 min-w-0"
                />
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)] font-mono text-xs">₹</span>
                  <input
                    type="number"
                    value={cat.amount || ''}
                    onChange={(e) => updateCategory(cat.id, 'amount', parseInt(e.target.value) || 0)}
                    disabled={isSalaries}
                    className="w-20 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded px-2 py-1 outline-none text-right font-mono text-sm disabled:opacity-50 focus:border-[var(--accent)]"
                  />
                  {!isSalaries && (
                    <button onClick={() => removeCategory(cat.id)} className="opacity-0 group-hover:opacity-100 p-1 text-[var(--text-muted)] hover:text-[var(--accent-danger)] transition-all">
                      <Trash2 size={14} />
                    </button>
                  )}
                  {isSalaries && <div className="w-6" />}
                </div>
              </div>
              <div className="h-1 w-full bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--text-muted)] rounded-full" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={addCategory} className="text-sm text-[var(--accent)] hover:text-blue-400 text-left mt-2 transition-colors w-max">
        + Add Category
      </button>

      <div className="mt-4 pt-4 border-t border-[var(--bg-border)] flex flex-col items-end">
        <span className="text-[11px] uppercase text-[var(--text-secondary)] font-mono mb-1">TOTAL BURN</span>
        <span className="font-mono text-2xl font-semibold">₹{formatNumber(totalBurn)}</span>
      </div>
    </div>
  );
}
