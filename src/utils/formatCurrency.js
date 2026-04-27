// Currency formatting utilities

const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const USD_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const INR_TO_USD_RATE = 0.012; // Approximate

export function formatCurrency(amount, currency = 'INR') {
  if (currency === 'USD') {
    return USD_FORMATTER.format(Math.round(amount * INR_TO_USD_RATE));
  }
  return INR_FORMATTER.format(amount);
}

export function formatCompact(amount, currency = 'INR') {
  const value = currency === 'USD' ? amount * INR_TO_USD_RATE : amount;
  const prefix = currency === 'USD' ? '$' : '₹';
  
  if (value >= 10000000) {
    return `${prefix}${(value / 10000000).toFixed(1)}Cr`;
  }
  if (value >= 100000) {
    return `${prefix}${(value / 100000).toFixed(1)}L`;
  }
  if (value >= 1000) {
    return `${prefix}${(value / 1000).toFixed(1)}K`;
  }
  return `${prefix}${Math.round(value)}`;
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatINR(amount) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${Math.round(amount)}`;
}

export function formatRunwayText(months) {
  if (months === Infinity) return "Infinite";
  const m = Math.floor(months);
  const d = Math.round((months - m) * 30.44);
  
  if (m === 0) return `${d} days`;
  if (d === 0) return `${m} months`;
  return `${m} months ${d} days`;
}

export function formatDate(date) {
  if (!date) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}
