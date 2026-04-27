// HUD bar — always visible during simulation
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, formatCompact } from '../utils/formatCurrency';
import { getStateLabel, getStateColor } from '../utils/calculateRunway';

export default function RunwayHUD({ state, actions }) {
  const {
    startupName, cashRemaining, monthlyBurn, daysRemaining,
    runwayMonths, runwayState, team, speed, simDate, gamePhase, currency
  } = state;

  const [displayedDays, setDisplayedDays] = useState(daysRemaining);
  const [displayedCash, setDisplayedCash] = useState(cashRemaining);
  const prevDaysRef = useRef(daysRemaining);

  // Animate numbers
  useEffect(() => {
    const targetDays = daysRemaining;
    const start = prevDaysRef.current;
    const diff = targetDays - start;
    const steps = 10;
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      if (step >= steps) {
        setDisplayedDays(targetDays);
        prevDaysRef.current = targetDays;
        clearInterval(timer);
      } else {
        setDisplayedDays(Math.round(start + (diff * step / steps)));
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, [daysRemaining]);

  useEffect(() => {
    setDisplayedCash(cashRemaining);
  }, [cashRemaining]);

  const stateColor = getStateColor(runwayState);
  const stateLabel = getStateLabel(runwayState);
  const isPulsing = runwayState === 'danger' || runwayState === 'critical' || runwayState === 'terminal';

  // Generate geometric logo from name
  const logoSeed = startupName.split('').reduce((a, c) => a + c.charCodeAt(0), 0);

  const formattedDate = simDate.toLocaleDateString('en-IN', { 
    month: 'short', 
    year: 'numeric' 
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-40">
      {/* Main HUD Bar */}
      <div className="glass" style={{
        borderBottom: `1px solid ${stateColor}22`,
      }}>
        <div className="flex items-center justify-between px-4 py-2 md:px-6 md:py-3 max-w-[1400px] mx-auto">
          {/* LEFT: Startup info */}
          <div className="flex items-center gap-3 min-w-0">
            {/* Geometric logo */}
            <div 
              className="w-8 h-8 rounded-md flex-shrink-0 flex items-center justify-center text-xs font-bold"
              style={{
                background: `linear-gradient(${logoSeed % 360}deg, ${stateColor}44, ${stateColor}22)`,
                border: `1px solid ${stateColor}44`,
                color: stateColor,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {startupName.slice(0, 2).toUpperCase()}
            </div>
            
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate" style={{ fontFamily: 'var(--font-display)' }}>
                {startupName}
              </div>
              <div className="text-xs" style={{ color: '#666' }}>
                {formattedDate}
              </div>
            </div>
          </div>

          {/* CENTER: Countdown */}
          <div className="text-center flex-1 mx-4">
            <motion.div
              animate={isPulsing ? { 
                scale: [1, 1.02, 1],
                opacity: [1, 0.8, 1]
              } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <div 
                className="text-2xl md:text-3xl font-bold tabular-nums tracking-tight"
                style={{ 
                  color: stateColor,
                  fontFamily: 'var(--font-mono)',
                  textShadow: `0 0 20px ${stateColor}44`,
                }}
              >
                {displayedDays} DAYS
              </div>
              <div className="text-xs tabular-nums" style={{ color: `${stateColor}88` }}>
                {runwayMonths === Infinity ? '∞' : runwayMonths.toFixed(1)} months runway
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Stats and controls */}
          <div className="flex items-center gap-4">
            {/* Financial stats - hidden on small screens */}
            <div className="hidden md:flex flex-col items-end gap-0.5">
              <div className="text-xs" style={{ color: '#888' }}>
                Cash: <span className="text-white font-medium tabular-nums">
                  {formatCompact(displayedCash, currency)}
                </span>
              </div>
              <div className="text-xs" style={{ color: '#888' }}>
                Burn: <span style={{ color: '#ff6644' }} className="font-medium tabular-nums">
                  {formatCompact(monthlyBurn, currency)}/mo
                </span>
              </div>
              <div className="text-xs" style={{ color: '#888' }}>
                Team: <span className="text-white font-medium">{team.length}</span>
              </div>
            </div>

            {/* Speed controls */}
            <div className="flex items-center gap-1">
              {[1, 2, 5, 10].map(s => (
                <button
                  key={s}
                  onClick={() => actions.setSpeed(s)}
                  className="px-2 py-1 text-xs font-mono rounded transition-all duration-200"
                  style={{
                    background: speed === s ? stateColor + '33' : 'transparent',
                    color: speed === s ? stateColor : '#666',
                    border: `1px solid ${speed === s ? stateColor + '44' : '#333'}`,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Pause */}
            <button
              onClick={actions.togglePause}
              className="w-8 h-8 flex items-center justify-center rounded-md transition-all duration-200"
              style={{
                background: gamePhase === 'paused' ? stateColor + '33' : '#1a1a1a',
                border: `1px solid ${gamePhase === 'paused' ? stateColor + '44' : '#333'}`,
                color: gamePhase === 'paused' ? stateColor : '#888',
              }}
            >
              {gamePhase === 'paused' ? '▶' : '⏸'}
            </button>
          </div>
        </div>
      </div>

      {/* State Banner */}
      <AnimatePresence mode="wait">
        <motion.div
          key={runwayState}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.3 }}
          className="text-center py-1 text-xs font-medium tracking-widest"
          style={{
            background: `linear-gradient(90deg, transparent, ${stateColor}15, transparent)`,
            color: stateColor,
            fontFamily: 'var(--font-mono)',
            borderBottom: `1px solid ${stateColor}11`,
          }}
        >
          {stateLabel}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
