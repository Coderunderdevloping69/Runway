import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SettingsPanel({ state, onClose, setHasData }) {
  const { settings, setSettings } = state;
  const [apiKeyInput, setApiKeyInput] = useState(localStorage.getItem('claude_api_key') || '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');

  const updateSetting = (key, value) => {
    setSettings(s => ({ ...s, [key]: value }));
  };

  const saveApiKey = () => {
    localStorage.setItem('claude_api_key', apiKeyInput);
    alert('API Key saved to localStorage');
  };

  const clearData = () => {
    if (confirm('Clear all data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const exportJSON = () => {
    const data = {
      cash: state.cash,
      burnCategories: state.burnCategories,
      team: state.team,
      scenarios: state.scenarios,
      settings: state.settings
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'runway-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ x: 340 }}
      animate={{ x: 0 }}
      exit={{ x: 340 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed top-0 right-0 bottom-0 w-[340px] bg-[var(--bg-surface)] border-l border-[var(--bg-border)] z-50 flex flex-col shadow-2xl"
    >
      <div className="h-[52px] border-b border-[var(--bg-border)] flex items-center justify-between px-6 shrink-0 bg-[var(--bg-base)]">
        <h2 className="font-mono font-semibold">Settings</h2>
        <button onClick={onClose} className="text-[var(--text-muted)] hover:text-white">✕</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
        
        {/* General */}
        <div className="flex flex-col gap-4">
          <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">GENERAL</label>
          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Startup Name"
              value={settings.startupName || ''}
              onChange={e => updateSetting('startupName', e.target.value)}
              className="bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div className="flex gap-2">
            {['INR', 'USD'].map(c => (
              <button
                key={c}
                onClick={() => updateSetting('currency', c)}
                className={`flex-1 py-1.5 text-xs font-mono rounded border transition-colors ${
                  settings.currency === c 
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]' 
                    : 'border-[var(--bg-border)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* AI Features */}
        <div className="flex flex-col gap-4">
          <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">AI FEATURES</label>
          <div className="flex flex-col gap-2">
            <input
              type="password"
              placeholder="OpenRouter API Key"
              value={apiKeyInput}
              onChange={e => setApiKeyInput(e.target.value)}
              className="bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded px-3 py-2 text-sm outline-none focus:border-[var(--accent)] font-mono"
            />
            <button onClick={saveApiKey} className="text-xs text-[var(--accent)] hover:underline self-start">
              Save API Key
            </button>
          </div>
        </div>

        {/* Data */}
        <div className="flex flex-col gap-4">
          <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">DATA</label>
          <div className="flex flex-col gap-2 items-start">
            <button onClick={exportJSON} className="text-sm text-[var(--text-secondary)] hover:text-white">Export to JSON</button>
            <button onClick={clearData} className="text-sm text-[var(--accent-danger)] hover:underline">Clear all data</button>
          </div>
        </div>

        {/* About */}
        <div className="flex flex-col gap-4 pt-4 border-t border-[var(--bg-border)]">
          <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">ABOUT</label>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Runway is a professional fintech dashboard designed to help founders exactly understand when they run out of money. Built with React and Tailwind.
          </p>
        </div>

      </div>
    </motion.div>
  );
}
