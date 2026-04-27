import { useEffect, useRef } from 'react';

export default function usePersistence(state) {
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      localStorage.setItem('runway_cash', JSON.stringify(state.cash));
      localStorage.setItem('runway_categories', JSON.stringify(state.burnCategories));
      localStorage.setItem('runway_team', JSON.stringify(state.team));
      localStorage.setItem('runway_scenarios', JSON.stringify(state.scenarios));
      localStorage.setItem('runway_settings', JSON.stringify(state.settings));
    }, 500);

    return () => clearTimeout(timeoutRef.current);
  }, [state.cash, state.burnCategories, state.team, state.scenarios, state.settings]);
}
