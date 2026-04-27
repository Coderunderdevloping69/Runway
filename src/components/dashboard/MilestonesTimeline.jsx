import React from 'react';
import { motion } from 'framer-motion';
import { formatINR } from '../../utils/formatCurrency';

const getMilestones = ({ cash, totalBurn, runwayMonths, runwayEndDate }) => {
  const today = new Date();
  const milestones = [];

  // Empty state handling
  if (!cash || runwayMonths === Infinity) return [];

  // TODAY
  milestones.push({
    type: 'today',
    date: today,
    label: 'Today',
    sublabel: `₹${formatINR(cash)} in bank`,
    dotColor: 'var(--text-secondary)',
    urgent: false
  });

  // START FUNDRAISING (6 months before runway end)
  if (runwayMonths > 6) {
    const fundraiseDate = new Date(runwayEndDate);
    fundraiseDate.setMonth(fundraiseDate.getMonth() - 6);
    milestones.push({
      type: 'fundraise',
      date: fundraiseDate,
      label: 'Start Fundraising',
      sublabel: '6 months of runway remaining — ideal raise window',
      dotColor: 'var(--accent)',
      urgent: runwayMonths < 8
    });
  }

  // DANGER ZONE (3 months before runway end)
  if (runwayMonths > 3) {
    const dangerDate = new Date(runwayEndDate);
    dangerDate.setMonth(dangerDate.getMonth() - 3);
    milestones.push({
      type: 'danger',
      date: dangerDate,
      label: 'Last Cut Window',
      sublabel: '3 months left — final chance to meaningfully reduce burn',
      dotColor: 'var(--accent-warning)',
      urgent: runwayMonths < 5
    });
  }

  // CRITICAL (1 month before runway end)  
  if (runwayMonths > 1) {
    const criticalDate = new Date(runwayEndDate);
    criticalDate.setMonth(criticalDate.getMonth() - 1);
    milestones.push({
      type: 'critical',
      date: criticalDate,
      label: 'Critical Point',
      sublabel: '30 days left — decisions now have permanent consequences',
      dotColor: 'var(--accent-danger)',
      urgent: true
    });
  }

  // RUNWAY END (death date)
  milestones.push({
    type: 'end',
    date: new Date(runwayEndDate),
    label: 'Runway Ends',
    sublabel: `Cash hits zero — ${formatDate(new Date(runwayEndDate))}`,
    dotColor: 'var(--accent-danger)',
    urgent: true
  });

  return milestones.sort((a, b) => a.date - b.date);
};

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
};

const getDaysBetween = (date1, date2) => {
  const diffTime = Math.abs(date2 - date1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export default function MilestonesTimeline({ state }) {
  const { cash, totalBurn, runwayMonths, runwayEndDate } = state;
  const milestones = getMilestones({ cash, totalBurn, runwayMonths, runwayEndDate });

  return (
    <div className="w-full bg-[var(--bg-surface)] p-6 rounded-xl border border-[var(--bg-border)] flex flex-col gap-6">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">Critical Dates</h3>
      
      {milestones.length === 0 ? (
        <div className="text-center py-8 text-[var(--text-muted)] text-sm">
          Enter your financials to see critical dates
        </div>
      ) : (
        <div className="flex flex-col relative py-2">
          {milestones.map((milestone, index) => {
            const nextMilestone = milestones[index + 1];
            const daysGap = nextMilestone ? getDaysBetween(milestone.date, nextMilestone.date) : null;
            
            return (
              <React.Fragment key={index}>
                <motion.div 
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start relative py-4"
                >
                  {/* Left: Date */}
                  <div className="w-[80px] shrink-0 text-right pr-6 pt-0.5">
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {formatDate(milestone.date)}
                    </span>
                  </div>

                  {/* Center: Line and Dot */}
                  <div className="w-[24px] shrink-0 flex justify-center relative">
                    {/* The vertical line extends top/bottom. If it's the first/last, adjust. */}
                    <div 
                      className="absolute w-[2px] bg-[var(--bg-border)]"
                      style={{
                        top: index === 0 ? '8px' : '-16px',
                        bottom: index === milestones.length - 1 ? 'auto' : '-16px',
                        height: index === milestones.length - 1 ? '0' : 'auto'
                      }}
                    />
                    <div 
                      className="w-2 h-2 rounded-full relative z-10 mt-1.5"
                      style={{ 
                        backgroundColor: milestone.dotColor,
                        opacity: milestone.type === 'today' || milestone.urgent ? 1 : 0.4
                      }}
                    />
                  </div>

                  {/* Right: Content */}
                  <div className="flex-1 pl-4 pb-2">
                    <div className="flex items-center gap-3">
                      <h4 
                        className="text-[14px] font-medium"
                        style={{ color: milestone.urgent ? milestone.dotColor : 'var(--text-primary)' }}
                      >
                        {milestone.label}
                      </h4>
                      {milestone.type === 'today' && (
                        <span className="bg-[var(--bg-elevated)] border border-[var(--border)] text-[10px] text-[var(--text-muted)] px-2 py-0.5 rounded-full">
                          NOW
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed mt-1">
                      {milestone.sublabel}
                    </p>
                  </div>
                </motion.div>

                {/* Days Counter Gap */}
                {daysGap && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: (index * 0.08) + 0.1 }}
                    className="flex items-center h-[32px] relative"
                  >
                    <div className="w-[80px] shrink-0" />
                    <div className="w-[24px] shrink-0 flex justify-center relative">
                      <div className="absolute top-0 bottom-0 w-[2px] bg-[var(--bg-border)]" />
                    </div>
                    <div className="flex-1 pl-4 flex items-center">
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        ← {daysGap} days →
                      </span>
                    </div>
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}
