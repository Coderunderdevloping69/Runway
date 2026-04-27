export const calculateDefaultAlive = ({ 
  cash, 
  monthlyBurn, 
  currentMRR = 0, 
  monthlyGrowthRate = 0 // as decimal e.g. 0.10 = 10%
}) => {
  if (monthlyBurn <= 0) return { 
    status: 'PROFITABLE', 
    message: 'Already profitable',
    monthsToBreakeven: 0,
    breakEvenDate: new Date()
  };

  // If no revenue, check if default dead
  if (currentMRR === 0 || monthlyGrowthRate === 0) {
    const runwayMonths = cash / monthlyBurn;
    return {
      status: 'DEFAULT_DEAD',
      message: 'No revenue growth modeled',
      monthsToBreakeven: null,
      breakEvenDate: null,
      runwayMonths,
      cashAtDeath: 0
    };
  }

  // Simulate month by month
  let remainingCash = cash;
  let mrr = currentMRR;
  let month = 0;
  const maxMonths = 60; // 5 year cap
  const timeline = [];

  while (month < maxMonths) {
    month++;
    mrr = mrr * (1 + monthlyGrowthRate);
    const netBurn = Math.max(0, monthlyBurn - mrr);
    remainingCash = remainingCash - netBurn;

    timeline.push({
      month,
      date: addMonths(new Date(), month),
      mrr: Math.round(mrr),
      netBurn: Math.round(netBurn),
      cash: Math.round(remainingCash),
      profitable: mrr >= monthlyBurn
    });

    // Breakeven reached
    if (mrr >= monthlyBurn) {
      return {
        status: 'DEFAULT_ALIVE',
        monthsToBreakeven: month,
        breakEvenDate: addMonths(new Date(), month),
        cashAtBreakeven: remainingCash,
        timeline
      };
    }

    // Cash runs out
    if (remainingCash <= 0) {
      return {
        status: 'DEFAULT_DEAD',
        monthsToDeath: month,
        deathDate: addMonths(new Date(), month),
        monthsToBreakeven: null,
        breakEvenDate: null,
        mrrAtDeath: Math.round(mrr),
        gapAtDeath: Math.round(monthlyBurn - mrr),
        timeline
      };
    }
  }

  return {
    status: 'DEFAULT_ALIVE',
    monthsToBreakeven: maxMonths,
    breakEvenDate: addMonths(new Date(), maxMonths),
    cashAtBreakeven: remainingCash,
    timeline
  };
};

const addMonths = (date, months) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
};

export const formatBreakevenDate = (date) => {
  if (!date) return null;
  return date.toLocaleDateString('en-IN', { 
    month: 'long', year: 'numeric' 
  });
};
