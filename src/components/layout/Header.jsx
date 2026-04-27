import { Sliders, Brain, BarChart3 } from 'lucide-react';

export default function Header({ onExport, onShare, onSettings, mobileView, setMobileView }) {
  return (
    <header className="h-[48px] sm:h-[52px] w-full border-b border-[var(--bg-border)] flex items-center justify-between px-4 sm:px-6 bg-[var(--bg-base)] shrink-0">
      <div className="font-mono font-semibold text-base sm:text-lg tracking-tight">runway</div>
      
      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-3 sm:gap-6">
        <button onClick={onExport} className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-2 sm:px-3 py-1">
          <span className="hidden sm:inline">Export Report</span>
          <span className="sm:hidden">Export</span>
        </button>
        <button onClick={onShare} className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-2 sm:px-3 py-1">Share</button>
        <button onClick={onSettings} className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-2 sm:px-3 py-1">Settings</button>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="flex sm:hidden items-center gap-1">
        <button 
          onClick={() => setMobileView('dashboard')}
          className={`flex items-center gap-1 px-2 py-1.5 rounded text-xs transition-colors ${
            mobileView === 'dashboard' 
              ? 'bg-[var(--accent)] text-white' 
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
          title="Dashboard"
        >
          <BarChart3 size={16} />
          <span className="hidden xs:inline">Dash</span>
        </button>
        <button 
          onClick={() => setMobileView('inputs')}
          className={`flex items-center gap-1 px-2 py-1.5 rounded text-xs transition-colors ${
            mobileView === 'inputs' 
              ? 'bg-[var(--accent)] text-white' 
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
          title="Inputs"
        >
          <Sliders size={16} />
          <span className="hidden xs:inline">Input</span>
        </button>
        <button 
          onClick={() => setMobileView('advisor')}
          className={`flex items-center gap-1 px-2 py-1.5 rounded text-xs transition-colors ${
            mobileView === 'advisor' 
              ? 'bg-[var(--accent)] text-white' 
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
          title="Advisor"
        >
          <Brain size={16} />
          <span className="hidden xs:inline">AI</span>
        </button>
      </div>
    </header>
  );
}
