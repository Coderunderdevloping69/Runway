import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { formatNumber } from '../../utils/formatCurrency';

export default function ShareCard({ state, onClose }) {
  const cardRef = useRef(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0a0a0a', scale: 2 });
    const link = document.createElement('a');
    link.download = 'runway-report.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopy = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0a0a0a', scale: 2 });
      canvas.toBlob(async (blob) => {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        alert('Copied to clipboard!');
      });
    } catch (e) {
      console.error(e);
      alert('Failed to copy to clipboard');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-xl p-6 flex flex-col gap-6 w-full max-w-2xl">
        
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Export Report</h2>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-white">✕</button>
        </div>

        {/* The Card to be exported */}
        <div className="flex justify-center bg-[var(--bg-base)] p-4 rounded-lg overflow-hidden">
          <div 
            ref={cardRef} 
            className="w-[600px] h-[315px] bg-[var(--bg-base)] border border-[var(--bg-border)] rounded-xl relative flex flex-col items-center justify-center p-8 shrink-0"
          >
            <div className="absolute top-6 left-6 font-mono font-bold text-lg">runway</div>
            
            <div className="flex flex-col items-center gap-2 mb-8">
              <span className="text-[140px] font-mono font-black leading-none" style={{ color: state.accentColor }}>{state.healthScore}</span>
              <span className="text-xl uppercase tracking-widest font-mono font-bold" style={{ color: state.accentColor }}>{state.healthLabel}</span>
            </div>

            <div className="absolute bottom-8 w-full px-12 flex justify-between items-end border-t border-[var(--bg-border)] pt-4">
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">Runway</span>
                <span className="font-mono text-xl">{state.runwayMonths === Infinity ? 'Infinite' : state.runwayMonths.toFixed(1) + ' months'}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">Cash Remaining</span>
                <span className="font-mono text-xl">₹{formatNumber(state.cash)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button onClick={handleCopy} className="px-4 py-2 border border-[var(--bg-border)] text-sm rounded hover:bg-[var(--bg-hover)] transition-colors">
            Copy Image
          </button>
          <button onClick={handleDownload} className="px-4 py-2 bg-[var(--accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors">
            Download PNG
          </button>
        </div>

      </div>
    </div>
  );
}
