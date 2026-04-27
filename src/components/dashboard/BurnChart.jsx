import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from 'recharts';
import { formatNumber } from '../../utils/formatCurrency';

export default function BurnChart({ state }) {
  const { projectedCashBalance, accentColor, scenarios } = state;

  const isScenarioActive = scenarios.burnReduction > 0 || scenarios.burnIncrease > 0 || scenarios.funding > 0 || scenarios.mrr > 0;

  // Enhance data with scenario projection if active
  const data = projectedCashBalance.map((point) => {
    let scenarioCash = null;
    if (isScenarioActive) {
      const { burn, cash } = state.scenarioRunway;
      scenarioCash = Math.max(0, cash - (burn * point.month));
    }
    
    return {
      month: `M${point.month}`,
      cash: point.cash,
      pessimistic: Math.max(0, state.cash - (state.totalBurn * 1.1 * point.month)),
      scenario: scenarioCash
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#111111]/90 backdrop-blur-md border border-[#222222] p-4 rounded-xl shadow-2xl font-mono text-sm">
          <p className="text-[#888888] mb-3 border-b border-[#222222] pb-2">{label}</p>
          {payload.map(p => (
            <p key={p.dataKey} style={{ color: p.stroke }} className="flex justify-between gap-6 mb-1">
              <span className="capitalize">{p.dataKey}:</span>
              <span className="font-semibold">₹{formatNumber(p.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return <div style={{ height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(30, 30, 40, 0.5)', borderRadius: '12px' }} className="text-[var(--text-muted)]">No projection data available</div>;
  }

  // Ensure we have valid hex color
  let accentColorHex = '#2563eb'; // default blue
  if (accentColor.includes('success')) {
    accentColorHex = '#10b981'; // green
  } else if (accentColor.includes('warning')) {
    accentColorHex = '#f59e0b'; // amber
  } else if (accentColor.includes('danger')) {
    accentColorHex = '#ef4444'; // red
  } else if (!accentColor.startsWith('var')) {
    accentColorHex = accentColor;
  }

  return (
    <div className="w-full h-full pb-4 bg-gradient-to-b from-[rgba(15,23,42,0.3)] to-transparent rounded-xl p-4">
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
          <defs>
            <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={accentColorHex} stopOpacity={0.7}/>
              <stop offset="95%" stopColor={accentColorHex} stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorPessimistic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="colorScenario" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
          <XAxis 
            dataKey="month" 
            axisLine={{ stroke: '#475569' }}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace', fontWeight: 500 }}
            dy={10}
          />
          <YAxis 
            axisLine={{ stroke: '#475569' }}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace', fontWeight: 500 }}
            tickFormatter={(val) => `₹${formatNumber(val)}`}
            width={90}
            dx={-5}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: accentColorHex, strokeWidth: 2, opacity: 0.5 }} />
          <ReferenceLine y={0} stroke="#64748b" strokeDasharray="5 5" label={{ position: 'insideTopLeft', value: 'RUNWAY DEADLINE', fill: '#64748b', fontSize: 11, fontFamily: 'monospace', offset: 10 }} />
          
          <Area 
            type="monotone" 
            dataKey="cash" 
            stroke={accentColorHex} 
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorCash)"
            isAnimationActive={true}
            activeDot={{ r: 8, fill: accentColorHex, stroke: '#ffffff', strokeWidth: 2 }} 
          />
          <Area 
            type="monotone" 
            dataKey="pessimistic" 
            stroke="#ef4444" 
            strokeWidth={2}
            strokeDasharray="5 5"
            fillOpacity={1}
            fill="url(#colorPessimistic)"
          />
          {isScenarioActive && (
            <Area 
              type="monotone" 
              dataKey="scenario" 
              stroke="#10b981" 
              strokeWidth={2}
              strokeDasharray="5 5"
              fillOpacity={1}
              fill="url(#colorScenario)"
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
