// Dynamic headline builder
import headlines from '../data/headlines';

export function generateHeadline(startupName, description, state, extraData = {}) {
  let category;
  
  // Pick category based on game state and randomness
  if (state === 'dead') {
    category = 'death';
  } else if (state === 'survived') {
    category = 'survival';
  } else if (extraData.layoffs) {
    category = 'layoffs';
  } else if (extraData.funding) {
    category = 'funding';
  } else {
    const rand = Math.random();
    if (state === 'safe') {
      category = rand < 0.4 ? 'growth' : rand < 0.7 ? 'neutral' : 'drama';
    } else if (state === 'warning') {
      category = rand < 0.3 ? 'warning' : rand < 0.6 ? 'neutral' : 'drama';
    } else if (state === 'danger' || state === 'critical') {
      category = rand < 0.5 ? 'warning' : rand < 0.8 ? 'drama' : 'layoffs';
    } else if (state === 'terminal') {
      category = rand < 0.7 ? 'warning' : 'drama';
    } else {
      category = 'neutral';
    }
  }

  const templates = headlines[category] || headlines.neutral;
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // Fill in template variables
  const users = Math.floor(1000 + Math.random() * 50000);
  const growthPct = Math.floor(10 + Math.random() * 200);
  const weeksLeft = extraData.weeksLeft || Math.floor(2 + Math.random() * 12);
  const amount = extraData.amount || `${Math.floor(1 + Math.random() * 10)}Cr`;
  const layoffCount = extraData.layoffCount || Math.floor(2 + Math.random() * 8);
  const monthsAlive = extraData.monthsAlive || Math.floor(3 + Math.random() * 18);
  
  return template
    .replace('{STARTUP}', startupName)
    .replace('{DESCRIPTION}', description || 'disrupt the market')
    .replace('{N}', String(category === 'growth' ? users : category === 'layoffs' ? layoffCount : monthsAlive))
    .replace('{X}', String(weeksLeft))
    .replace('{AMOUNT}', amount);
}

export function generateDate(dayOffset = 0) {
  const baseDate = new Date(2024, 0, 1); // Start from Jan 2024
  baseDate.setDate(baseDate.getDate() + dayOffset);
  return baseDate.toLocaleDateString('en-IN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}
