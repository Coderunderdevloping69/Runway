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
    return <div style={{ height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No projection data available</div>;
  }

  const accentColorHex = accentColor.startsWith('var') ? '#2563eb' : accentColor;

  return (
    <div className="w-full h-full pb-4">
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={accentColorHex} stopOpacity={0.6}/>
              <stop offset="95%" stopColor={accentColorHex} stopOpacity={0.0}/>
            </linearGradient>
            <linearGradient id="colorPessimistic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0.0}/>
            </linearGradient>
            <linearGradient id="colorScenario" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#16a34a" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} opacity={0.7} />
          <XAxis 
            dataKey="month" 
            axisLine={{ stroke: '#222222' }}
            tickLine={false}
            tick={{ fill: '#888888', fontSize: 10, fontFamily: 'monospace' }}
            dy={15}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#888888', fontSize: 10, fontFamily: 'monospace' }}
            tickFormatter={(val) => `₹${formatNumber(val)}`}
            width={80}
            dx={-10}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#444444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'RUNWAY DEADLINE', fill: '#444444', fontSize: 10, fontFamily: 'monospace' }} />
          
          <Area 
            type="monotone" 
            dataKey="cash" 
            stroke={accentColorHex} 
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorCash)"
            activeDot={{ r: 6, fill: '#000', stroke: accentColorHex, strokeWidth: 3 }} 
          />
          <Area 
            type="monotone" 
            dataKey="pessimistic" 
            stroke="#dc2626" 
            strokeWidth={2}
            strokeDasharray="5 5"
            fillOpacity={1}
            fill="url(#colorPessimistic)"
          />
          {isScenarioActive && (
            <Area 
              type="monotone" 
              dataKey="scenario" 
              stroke="#16a34a" 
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
