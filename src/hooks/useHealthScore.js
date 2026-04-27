export default function useHealthScore({ runwayMonths, burnCategories, totalBurn, teamCost, scenarios }) {
  let score = 0;
  
  if (runwayMonths > 18) score += 50;
  else if (runwayMonths >= 12) score += 40;
  else if (runwayMonths >= 6) score += 30;
  else if (runwayMonths >= 3) score += 15;
  else if (runwayMonths >= 1) score += 5;
  
  const teamPercent = totalBurn > 0 ? (teamCost / totalBurn) * 100 : 0;
  if (teamPercent > 80) score += 25;
  
  const infraCost = burnCategories.find(c => c.name.toLowerCase() === 'infrastructure')?.amount || 0;
  const infraPercent = totalBurn > 0 ? (infraCost / totalBurn) * 100 : 0;
  if (infraPercent > 40) score -= 10;
  
  const marketingCost = burnCategories.find(c => c.name.toLowerCase() === 'marketing')?.amount || 0;
  const marketingPercent = totalBurn > 0 ? (marketingCost / totalBurn) * 100 : 0;
  if (marketingPercent > 50 && runwayMonths < 6) score -= 15;
  
  const hasDominantCategory = burnCategories.some(c => (totalBurn > 0 ? (c.amount / totalBurn) * 100 : 0) > 60);
  if (!hasDominantCategory) score += 15;
  
  const isScenarioModeled = scenarios.burnReduction > 0 || scenarios.burnIncrease > 0 || scenarios.funding > 0 || scenarios.mrr > 0;
  if (isScenarioModeled) score += 10;
  
  score = Math.max(0, Math.min(100, score));
  
  let label = 'CRITICAL';
  if (score >= 80) label = 'HEALTHY';
  else if (score >= 60) label = 'STABLE';
  else if (score >= 40) label = 'WATCHFUL';
  else if (score >= 20) label = 'AT RISK';

  return { score, label, breakdown: { teamPercent, infraPercent, marketingPercent } };
}
