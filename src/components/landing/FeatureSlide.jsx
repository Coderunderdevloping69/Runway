import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Brain, Sliders, TrendingDown, Globe, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

const features = [
  {
    icon: BarChart2,
    title: "Burn Breakdown",
    desc: "See exactly where your money goes — by category, by person, by week. Not one number, the whole picture.",
    gradient: "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%)"
  },
  {
    icon: Brain,
    title: "AI Board Advisor",
    desc: "Claude analyzes your financials and gives you brutally honest, tactical advice. No fluff. Just the truth.",
    gradient: "linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)"
  },
  {
    icon: Sliders,
    title: "Scenario Modeling",
    desc: "What if you cut marketing by 30%? What if you raised ₹50L today? See the impact before you decide.",
    gradient: "linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(244, 114, 182, 0.2) 100%)"
  },
  {
    icon: TrendingDown,
    title: "Health Score",
    desc: "A single 0-100 number that tells you where you stand. Powered by burn efficiency, concentration risk, and runway depth.",
    gradient: "linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(74, 222, 128, 0.2) 100%)"
  },
  {
    icon: Globe,
    title: "Market Pulse",
    desc: "Real-time VC funding sentiment and market context so you know if now is the right time to raise.",
    gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(34, 211, 238, 0.2) 100%)"
  },
  {
    icon: Download,
    title: "Board Report Export",
    desc: "One click exports a clean PDF investor update with your runway, burn breakdown, and advisor notes.",
    gradient: "linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(251, 146, 60, 0.2) 100%)"
  }
];

export default function FeatureSlide() {
  const scrollContainer = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    // Add webkit scrollbar hiding styles
    const style = document.createElement('style');
    style.innerHTML = `.feature-scroll-container::-webkit-scrollbar { display: none; }`;
    document.head.appendChild(style);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const checkScroll = () => {
    if (scrollContainer.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction) => {
    if (scrollContainer.current) {
      const scrollAmount = 400;
      const target = direction === 'left' 
        ? scrollContainer.current.scrollLeft - scrollAmount
        : scrollContainer.current.scrollLeft + scrollAmount;
      
      scrollContainer.current.scrollTo({
        left: target,
        behavior: 'smooth'
      });
      
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="py-[120px] px-6 flex flex-col items-center bg-gradient-to-b from-[var(--bg-base)] to-[var(--bg-surface)]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col items-center text-center mb-16 max-w-[600px]"
      >
        <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4">
          Powerful Features
        </div>
        <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.3] text-[var(--text-primary)]">
          Everything you need to survive
        </h2>
        <p className="text-[14px] text-[var(--text-secondary)] mt-4">
          Scroll through our complete toolkit for startup financial management
        </p>
      </motion.div>

      {/* Scroll Container with Controls */}
      <div className="w-full max-w-[1200px] relative">
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[var(--bg-base)]/80 backdrop-blur-md hover:bg-[var(--bg-base)]/95 border border-[var(--border)] rounded-full p-2 transition-all shadow-lg"
          >
            <ChevronLeft size={24} className="text-[var(--text-primary)]" />
          </motion.button>
        )}

        {/* Cards Container */}
        <div
          ref={scrollContainer}
          onScroll={checkScroll}
          className="feature-scroll-container flex gap-6 overflow-x-auto pb-4 scroll-smooth px-4"
          style={{
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="flex-shrink-0 w-[320px] group"
              >
                <div className="h-full bg-[var(--bg-surface)] border border-[var(--border)] rounded-[var(--radius-lg)] p-8 flex flex-col gap-4 transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-lg hover:shadow-[var(--accent)]/10 backdrop-blur-sm"
                  style={{ background: feature.gradient }}>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-[var(--bg-base)]/40 border border-[var(--border)] flex items-center justify-center group-hover:bg-[var(--accent)]/10 transition-all">
                    <IconComponent size={24} className="text-[var(--accent)]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6] flex-grow">
                    {feature.desc}
                  </p>

                  {/* Learn More Arrow */}
                  <div className="flex items-center gap-2 text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Learn more</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[var(--bg-base)]/80 backdrop-blur-md hover:bg-[var(--bg-base)]/95 border border-[var(--border)] rounded-full p-2 transition-all shadow-lg"
          >
            <ChevronRight size={24} className="text-[var(--text-primary)]" />
          </motion.button>
        )}
      </div>

      {/* Mobile Hint */}
      <div className="mt-8 flex md:hidden items-center justify-center gap-2 text-[12px] text-[var(--text-muted)]">
        <span>← Swipe to explore →</span>
      </div>
    </section>
  );
}
