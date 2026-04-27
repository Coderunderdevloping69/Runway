// Core runway calculation utilities

export function calculateRunway(cashRemaining, monthlyBurn) {
  if (monthlyBurn <= 0) return Infinity;
  return cashRemaining / monthlyBurn;
}

export function calculateDaysRemaining(cashRemaining, monthlyBurn) {
  const months = calculateRunway(cashRemaining, monthlyBurn);
  return Math.max(0, Math.floor(months * 30));
}

export function getRunwayState(runwayMonths) {
  if (runwayMonths > 12) return 'safe';
  if (runwayMonths > 6) return 'warning';
  if (runwayMonths > 3) return 'danger';
  if (runwayMonths > 1) return 'critical';
  return 'terminal';
}

export function getStateLabel(state) {
  const labels = {
    safe: '✅ BREATHING ROOM',
    warning: '⚠️ TREAD CAREFULLY',
    danger: '🔴 DANGER ZONE',
    critical: '💀 CRITICAL MASS',
    terminal: '☠️ FINAL HOURS',
    dead: '💀 GAME OVER',
    survived: '🎉 SERIES A SECURED',
  };
  return labels[state] || state;
}

export function getStateColor(state) {
  const colors = {
    safe: '#00ff88',
    warning: '#ffaa00',
    danger: '#ff3333',
    critical: '#ff0000',
    terminal: '#ff0000',
    dead: '#666666',
    survived: '#00ff88',
  };
  return colors[state] || '#ffffff';
}

export function projectCashflow(cashRemaining, monthlyBurn, months = 12) {
  const projections = [];
  let cash = cashRemaining;
  for (let i = 0; i <= months; i++) {
    projections.push({
      month: i,
      cash: Math.max(0, cash),
      burn: monthlyBurn,
    });
    cash -= monthlyBurn;
  }
  return projections;
}

export function calculateRunwayDays(cash, burn) {
  if (burn <= 0) return Infinity;
  return (cash / burn) * 30.44;
}

export function calculateRunwayEndDate(cash, burn) {
  if (burn <= 0) return null;
  const days = calculateRunwayDays(cash, burn);
  const date = new Date();
  date.setDate(date.getDate() + Math.floor(days));
  return date;
}

export function calculateDailyBurn(burn) {
  return burn / 30.44;
}

export function calculateWeeklyBurn(burn) {
  return burn / 4.345;
}

export function projectCashBalance(cash, burn, months = 24) {
  const projections = [];
  let currentCash = cash;
  for (let i = 0; i <= months; i++) {
    const d = new Date();
    d.setMonth(d.getMonth() + i);
    projections.push({
      month: i,
      date: d,
      cash: Math.max(0, currentCash),
      burn: burn,
    });
    currentCash -= burn;
    if (currentCash < 0 && projections[projections.length - 1].cash === 0) {
        // keep one zero element to show bottom out, but not forever
        if (i > (cash / burn) + 1) break;
    }
  }
  return projections;
}

export function calculateScenario(cash, burn, { burnReduction = 0, burnIncrease = 0, funding = 0, mrr = 0 }) {
  const multiplier = 1 + (burnIncrease / 100) - (burnReduction / 100);
  const newBurn = Math.max(0, (burn * multiplier) - mrr);
  const newCash = cash + funding;
  const newRunway = newBurn <= 0 ? Infinity : newCash / newBurn;
  return {
    cash: newCash,
    burn: newBurn,
    runwayMonths: newRunway,
    diffMonths: newRunway - (burn <= 0 ? Infinity : cash / burn)
  };
}
