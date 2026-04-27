import AIAdvisor from '../advisor/AIAdvisor';
import MarketPulse from '../advisor/MarketPulse';

export default function RightPanel({ state, advisor, mobileView }) {
  const isMobileAdvisorView = typeof window !== 'undefined' && window.innerWidth < 1024 && mobileView === 'advisor';
  
  return (
    <div 
      className="hidden xl:flex xl:w-[320px] 2xl:w-[340px] h-full overflow-y-auto bg-[var(--bg-surface)] border-l border-[var(--bg-border)] shrink-0 flex-col gap-6 xl:gap-8 p-4 xl:p-6"
      style={isMobileAdvisorView ? { display: 'flex' } : {}}
    >
      <AIAdvisor state={state} advisor={advisor} />
      <MarketPulse />
    </div>
  );
}
