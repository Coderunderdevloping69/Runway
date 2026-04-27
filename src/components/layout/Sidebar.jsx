import CashInput from '../inputs/CashInput';
import BurnBreakdown from '../inputs/BurnBreakdown';
import TeamPanel from '../inputs/TeamPanel';

export default function Sidebar({ state, mobileView }) {
  const isMobileInputsView = typeof window !== 'undefined' && window.innerWidth < 1024 && mobileView === 'inputs';
  
  return (
    <div 
      className="hidden lg:flex lg:w-[280px] xl:w-[320px] h-full overflow-y-auto bg-[var(--bg-surface)] border-r border-[var(--bg-border)] shrink-0 flex-col gap-6 p-4 xl:p-6"
      style={isMobileInputsView ? { display: 'flex' } : {}}
    >
      <CashInput state={state} />
      <BurnBreakdown state={state} />
      <TeamPanel state={state} />
    </div>
  );
}
