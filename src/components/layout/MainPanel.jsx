import { motion } from 'framer-motion';
import RunwayTimeline from '../dashboard/RunwayTimeline';
import HealthScore from '../dashboard/HealthScore';
import BurnChart from '../dashboard/BurnChart';
import CategoryBreakdown from '../dashboard/CategoryBreakdown';
import ScenarioModeler from '../dashboard/ScenarioModeler';
import DefaultAlive from '../dashboard/DefaultAlive';
import MilestonesTimeline from '../dashboard/MilestonesTimeline';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
};

export default function MainPanel({ state, mobileView }) {
  const isMobileNonDashboard = typeof window !== 'undefined' && window.innerWidth < 1024 && mobileView !== 'dashboard';
  
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex-1 h-full overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 md:gap-8"
      style={isMobileNonDashboard ? { display: 'none' } : {}}
    >
      {/* Top Section - Health & Timeline */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:items-center">
        <div className="flex-1 min-w-0">
          <RunwayTimeline state={state} />
        </div>
        <div className="shrink-0 w-full lg:w-auto">
          <HealthScore state={state} />
        </div>
      </motion.div>

      {/* Hero Section - Large Graph */}
      <motion.div variants={itemVariants} className="w-full bg-[var(--bg-surface)] p-4 sm:p-6 rounded-2xl border border-[var(--bg-border)] shadow-xl relative overflow-hidden group flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-base)] opacity-10 pointer-events-none" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
          <h2 className="font-mono text-xs sm:text-sm tracking-widest uppercase text-[var(--text-secondary)]">Burn Trajectory Projection</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span className="font-mono text-xs text-[var(--text-muted)]">Live Simulation</span>
          </div>
        </div>
        {/* We override the BurnChart's default height here by wrapping it in a taller container */}
        <div className="h-[250px] sm:h-[300px] md:h-[350px] w-full flex-1 relative">
          <div className="absolute inset-0">
            <BurnChart state={state} />
          </div>
        </div>
      </motion.div>

      {/* Bottom Section - Controls & Breakdown */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
        <div className="flex-1 min-w-0">
          <CategoryBreakdown state={state} />
        </div>
        <div className="flex-1 min-w-0">
          <ScenarioModeler state={state} />
        </div>
      </motion.div>

      {/* Default Alive Calculator */}
      <motion.div variants={itemVariants} className="w-full">
        <DefaultAlive state={state} />
      </motion.div>

      {/* Critical Dates Timeline */}
      <motion.div variants={itemVariants} className="w-full pb-4 sm:pb-6 md:pb-8">
        <MilestonesTimeline state={state} />
      </motion.div>
    </motion.div>
  );
}
