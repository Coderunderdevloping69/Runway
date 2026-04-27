import { useState, useMemo } from 'react';
import { calculateRunwayDays, calculateRunwayEndDate, calculateDailyBurn, calculateWeeklyBurn, projectCashBalance, calculateScenario } from '../utils/calculateRunway';
import useHealthScore from './useHealthScore';
import usePersistence from './usePersistence';

const DEFAULT_CATEGORIES = [
  { id: '1', name: 'Salaries', amount: 0 },
  { id: '2', name: 'Infrastructure', amount: 0 },
  { id: '3', name: 'Marketing', amount: 0 },
  { id: '4', name: 'Office', amount: 0 },
  { id: '5', name: 'Misc', amount: 0 },
];

export default function useRunwayCalculator() {
  const [cash, setCash] = useState(() => {
    try { return JSON.parse(localStorage.getItem('runway_cash')) || 0; } catch { return 0; }
  });
  
  const [burnCategories, setBurnCategories] = useState(() => {
    try { return JSON.parse(localStorage.getItem('runway_categories')) || DEFAULT_CATEGORIES; } catch { return DEFAULT_CATEGORIES; }
  });
  
  const [team, setTeam] = useState(() => {
    try { return JSON.parse(localStorage.getItem('runway_team')) || []; } catch { return []; }
  });
  
  const [scenarios, setScenarios] = useState(() => {
    try { return JSON.parse(localStorage.getItem('runway_scenarios')) || { burnReduction: 0, burnIncrease: 0, funding: 0, mrr: 0 }; } catch { return { burnReduction: 0, burnIncrease: 0, funding: 0, mrr: 0 }; }
  });
  
  const [settings, setSettings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('runway_settings')) || { currency: 'INR', startupName: '', founderSalaryZero: true }; } catch { return { currency: 'INR', startupName: '', founderSalaryZero: true }; }
  });

  usePersistence({ cash, burnCategories, team, scenarios, settings });

  const teamCost = useMemo(() => team.reduce((sum, member) => sum + member.salary, 0), [team]);
  
  const categoriesWithTeam = useMemo(() => {
    const newCats = [...burnCategories];
    const salariesIdx = newCats.findIndex(c => c.name.toLowerCase() === 'salaries');
    if (salariesIdx >= 0) {
      newCats[salariesIdx] = { ...newCats[salariesIdx], amount: teamCost };
    }
    return newCats;
  }, [burnCategories, teamCost]);

  const totalBurn = useMemo(() => categoriesWithTeam.reduce((sum, cat) => sum + cat.amount, 0), [categoriesWithTeam]);
  
  const runwayMonths = totalBurn > 0 ? cash / totalBurn : Infinity;
  const runwayDays = calculateRunwayDays(cash, totalBurn);
  const runwayEndDate = calculateRunwayEndDate(cash, totalBurn);
  const dailyBurn = calculateDailyBurn(totalBurn);
  const weeklyBurn = calculateWeeklyBurn(totalBurn);
  
  const projectedCashBalance = useMemo(() => projectCashBalance(cash, totalBurn, 24), [cash, totalBurn]);
  const scenarioRunway = useMemo(() => calculateScenario(cash, totalBurn, scenarios), [cash, totalBurn, scenarios]);

  const { score: healthScore, label: healthLabel, breakdown: healthBreakdown } = useHealthScore({
    runwayMonths,
    burnCategories: categoriesWithTeam,
    totalBurn,
    teamCost,
    scenarios
  });

  const accentColor = useMemo(() => {
    if (healthScore >= 80) return 'var(--accent-success)';
    if (healthScore >= 40) return 'var(--accent-warning)';
    return 'var(--accent-danger)';
  }, [healthScore]);

  return {
    cash, setCash,
    burnCategories: categoriesWithTeam, setBurnCategories, totalBurn,
    team, setTeam, teamCost,
    scenarios, setScenarios,
    settings, setSettings,
    runwayMonths, runwayDays, runwayEndDate,
    dailyBurn, weeklyBurn,
    healthScore, healthLabel, healthBreakdown,
    projectedCashBalance,
    scenarioRunway,
    accentColor
  };
}
