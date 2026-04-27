import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion'; // Using standard framer-motion import
import { useNavigate } from 'react-router-dom';
import { BarChart2, Brain, Sliders, TrendingDown, Globe, Download, Menu, ArrowRight } from 'lucide-react';
import BlurText from '../components/ui/BlurText';
import HoverTypingText from '../components/ui/HoverTypingText';
import FaultyTerminal from '../components/ui/FaultyTerminal';

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans overflow-x-hidden selection:bg-[var(--accent)] selection:text-white">
      
      {/* NAVIGATION BAR */}
      <nav 
        className={`fixed top-0 left-0 right-0 h-[56px] z-50 transition-all duration-200 flex items-center justify-between px-6 
        ${scrolled ? 'bg-[var(--bg-base)]/80 backdrop-blur-md border-b border-[var(--border)]' : 'bg-transparent'}`}
      >
        {/* LEFT */}
        <div className="font-mono font-semibold text-[18px] text-[var(--text-primary)] select-none">
          runway
        </div>

        {/* CENTER (desktop only) */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How It Works', 'Why Runway', 'Open Source'].map((item) => {
            const id = item.toLowerCase().replace(/ /g, '-');
            return (
              <button 
                key={item}
                onClick={() => scrollTo(id)}
                className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              >
                {item}
              </button>
            )
          })}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app')}
            className="hidden sm:flex bg-[var(--text-primary)] text-[var(--bg-base)] px-[20px] py-[8px] rounded-[var(--radius-sm)] text-[14px] font-medium hover:opacity-90 transition-opacity"
          >
            Launch App &rarr;
          </button>
          
          <button 
            className="md:hidden text-[var(--text-primary)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="fixed top-[56px] left-0 right-0 bg-[var(--bg-surface)] border-b border-[var(--border)] z-40 p-4 flex flex-col gap-4 md:hidden shadow-xl">
          {['Features', 'How It Works', 'Why Runway', 'Open Source'].map((item) => {
            const id = item.toLowerCase().replace(/ /g, '-');
            return (
              <button 
                key={item}
                onClick={() => scrollTo(id)}
                className="text-[15px] font-medium text-left text-[var(--text-primary)] py-2 border-b border-[var(--border)] last:border-0"
              >
                {item}
              </button>
            )
          })}
          <button 
            onClick={() => navigate('/app')}
            className="mt-2 bg-[var(--text-primary)] text-[var(--bg-base)] px-[20px] py-[10px] rounded-[var(--radius-sm)] text-[15px] font-medium flex justify-center items-center"
          >
            Launch App &rarr;
          </button>
        </div>
      )}

      {/* SECTION 0: FAULTY TERMINAL CINEMATIC */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden z-10 bg-[var(--bg-base)]">
        {/* Background FaultyTerminal */}
        <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
          <FaultyTerminal
            scale={1.5}
            gridMul={[3, 1.5]}
            digitSize={1.2}
            timeScale={1}
            pause={false}
            scanlineIntensity={1}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={1}
            chromaticAberration={0}
            dither={0}
            curvature={0}
            tint="#3b82f6"
            mouseReact={true}
            mouseStrength={0.5}
            pageLoadAnimation={true}
            brightness={1}
          />
        </div>

        {/* Centered Content */}
        <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center max-w-4xl w-full">
          <div className="flex flex-col gap-8 items-center">
            <div className="flex flex-col items-center gap-1 md:gap-2">
              <BlurText
                text="Understand your burn."
                delay={50}
                className="text-4xl md:text-6xl font-mono font-bold tracking-tight text-white drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] justify-center"
              />
              <BlurText
                text="Extend your runway."
                delay={50}
                className="text-4xl md:text-6xl font-mono font-bold tracking-tight text-white drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] justify-center"
              />
              <HoverTypingText
                className="text-4xl md:text-6xl font-mono font-bold tracking-tight justify-center"
              />
            </div>

            <p className="text-[var(--text-primary)] font-mono text-sm md:text-base uppercase tracking-widest bg-black/60 px-6 py-3 rounded-lg backdrop-blur-md border border-white/10 shadow-xl">
              Take control of your startup's financial future.
            </p>

            <button
              onClick={() => navigate('/app')}
              className="mt-8 px-10 py-5 bg-[var(--accent)] hover:bg-blue-600 text-white font-mono font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_50px_rgba(37,99,235,0.6)] hover:scale-[1.05] flex items-center gap-3 cursor-pointer"
            >
              INITIALIZE DASHBOARD
              <span className="text-xl">→</span>
            </button>
            
            <div className="mt-20 animate-bounce text-[var(--text-muted)] flex flex-col items-center cursor-pointer" onClick={() => scrollTo('features')}>
              <span className="text-xs uppercase tracking-widest mb-2">Scroll Down</span>
              <span>↓</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden bg-[var(--bg-base)]">
        {/* Subtle noise overlay could go here, for now using just CSS bg */}
        
        <div className="flex flex-col items-center text-center max-w-[640px] z-10">
          <div className="mb-8 px-4 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] text-[12px] text-[var(--text-secondary)] tracking-wide">
            Free & Open Source &middot; No signup required
          </div>
          
          <h1 className="font-sans font-bold text-[40px] md:text-[64px] leading-[1.1] tracking-[-0.02em] mb-6">
            Know exactly when <br />
            <span className="text-[var(--accent-danger)]">your startup dies.</span>
          </h1>
          
          <p className="text-[18px] text-[var(--text-secondary)] leading-[1.6] max-w-[480px] mb-10">
            Runway is a financial dashboard for founders who want the truth, not a spreadsheet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              onClick={() => navigate('/app')}
              className="bg-[var(--text-primary)] text-[var(--bg-base)] px-[28px] py-[12px] rounded-[var(--radius-sm)] text-[15px] font-medium hover:opacity-90 transition-opacity"
            >
              Launch Runway &rarr;
            </button>
            <button 
              onClick={() => scrollTo('how-it-works')}
              className="bg-transparent text-[var(--text-secondary)] border border-[var(--border)] px-[28px] py-[12px] rounded-[var(--radius-sm)] text-[15px] font-medium hover:bg-[var(--bg-surface)] transition-colors"
            >
              See how it works &darr;
            </button>
          </div>
          
          <p className="text-[12px] text-[var(--text-muted)]">
            No account. No backend. Your data never leaves your browser.
          </p>
        </div>

        {/* Fake Dashboard Peek */}
        <div className="mt-20 w-full max-w-[800px] h-[300px] rounded-t-xl border border-[var(--border)] border-b-0 bg-[var(--bg-surface)] p-6 shadow-2xl relative overflow-hidden flex flex-col pointer-events-none">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded bg-[var(--bg-elevated)] border border-[var(--border)]"></div>
              <div className="h-4 w-32 bg-[var(--bg-elevated)] rounded"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-6 w-16 bg-[var(--bg-elevated)] rounded"></div>
              <div className="h-6 w-16 bg-[var(--bg-elevated)] rounded"></div>
            </div>
          </div>
          {/* Cards */}
          <div className="flex gap-4">
            <div className="flex-1 bg-[var(--bg-base)] border border-[var(--border)] rounded-lg p-5">
              <div className="text-[12px] text-[var(--text-muted)] mb-2 uppercase tracking-wider">Runway</div>
              <div className="text-3xl font-mono text-[var(--text-primary)] font-bold">147 DAYS</div>
            </div>
            <div className="flex-1 bg-[var(--bg-base)] border border-[var(--border)] rounded-lg p-5">
              <div className="text-[12px] text-[var(--text-muted)] mb-2 uppercase tracking-wider">Health Score</div>
              <div className="text-3xl font-mono text-[var(--accent)] font-bold">72 / 100</div>
            </div>
            <div className="flex-[2] bg-[var(--bg-base)] border border-[var(--border)] rounded-lg p-5 flex flex-col justify-end">
              {/* Fake chart bars */}
              <div className="flex items-end gap-2 h-12 w-full">
                <div className="flex-1 bg-[var(--accent)]/40 h-[60%] rounded-t-sm"></div>
                <div className="flex-1 bg-[var(--accent)]/50 h-[80%] rounded-t-sm"></div>
                <div className="flex-1 bg-[var(--accent)]/60 h-[70%] rounded-t-sm"></div>
                <div className="flex-1 bg-[var(--accent)] h-[100%] rounded-t-sm"></div>
              </div>
            </div>
          </div>
          {/* Fader to blend into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent"></div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <motion.section 
        className="py-[120px] px-6 flex flex-col items-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-8">
          The Problem
        </div>
        
        <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.3] text-center max-w-[600px] mb-16">
          Most founders only find out they're out of money when it's already too late.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 w-full max-w-[800px] gap-px bg-[var(--border)]">
          <div className="bg-[var(--bg-base)] p-8 text-center flex flex-col items-center">
            <div className="font-mono text-[48px] font-bold text-[var(--accent)] mb-2">90%</div>
            <div className="text-[14px] text-[var(--text-secondary)]">of startups fail due to cash flow problems</div>
          </div>
          <div className="bg-[var(--bg-base)] p-8 text-center flex flex-col items-center">
            <div className="font-mono text-[48px] font-bold text-[var(--accent)] mb-2">47%</div>
            <div className="text-[14px] text-[var(--text-secondary)]">of founders don't track burn weekly</div>
          </div>
          <div className="bg-[var(--bg-base)] p-8 text-center flex flex-col items-center">
            <div className="font-mono text-[48px] font-bold text-[var(--accent)] mb-2">3 wks</div>
            <div className="text-[14px] text-[var(--text-secondary)]">average time to fix a burn problem if caught early</div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: FEATURES */}
      <section id="features" className="py-[120px] px-6 bg-[var(--bg-surface)] flex flex-col items-center">
        <motion.div 
          className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          What Runway Does
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 max-w-[900px] w-full gap-px bg-[var(--bg-base)] border border-[var(--border)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.08 }}
        >
          {[
            { icon: BarChart2, title: "Burn Breakdown", desc: "See exactly where your money goes — by category, by person, by week. Not one number, the whole picture." },
            { icon: Brain, title: "AI Board Advisor", desc: "Claude analyzes your financials and gives you brutally honest, tactical advice. No fluff. Just the truth." },
            { icon: Sliders, title: "Scenario Modeling", desc: "What if you cut marketing by 30%? What if you raised ₹50L today? See the impact before you decide." },
            { icon: TrendingDown, title: "Health Score", desc: "A single 0-100 number that tells you where you stand. Powered by burn efficiency, concentration risk, and runway depth." },
            { icon: Globe, title: "Market Pulse", desc: "Real-time VC funding sentiment and market context so you know if now is the right time to raise." },
            { icon: Download, title: "Board Report Export", desc: "One click exports a clean PDF investor update with your runway, burn breakdown, and advisor notes." }
          ].map((feat, idx) => (
            <motion.div 
              key={idx} 
              variants={sectionVariants}
              className="bg-[var(--bg-surface)] p-[32px] flex flex-col"
            >
              <feat.icon size={24} className="text-[var(--accent)] mb-4" />
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">{feat.title}</h3>
              <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3.5: FEATURE SLIDE CAROUSEL */}
      <section className="py-[120px] px-6 flex flex-col items-center bg-[var(--bg-base)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-16 max-w-[600px]"
        >
          <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4">
            Feature Showcase
          </div>
          <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.3] text-[var(--text-primary)]">
            Explore our capabilities
          </h2>
          <p className="text-[14px] text-[var(--text-secondary)] mt-4">
            Swipe or scroll to see all features
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: BarChart2, title: "Burn Breakdown", desc: "See exactly where your money goes — by category, by person, by week." },
            { icon: Brain, title: "AI Board Advisor", desc: "Claude analyzes your financials and gives you brutally honest, tactical advice." },
            { icon: Sliders, title: "Scenario Modeling", desc: "Stress-test your financial model and visualize alternate survival timelines." },
            { icon: TrendingDown, title: "Health Score", desc: "A single 0-100 number that tells you where you stand. Fully transparent." },
            { icon: Globe, title: "Market Pulse", desc: "Real-time VC funding sentiment and market context for better decision-making." },
            { icon: Download, title: "Board Report Export", desc: "One click exports clean PDF investor updates with all your analysis." }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="h-full bg-[var(--bg-surface)] border border-[var(--border)] rounded-lg p-6 hover:border-[var(--accent)]/50 hover:shadow-lg hover:shadow-[var(--accent)]/10 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/20 transition-colors">
                    <Icon size={20} className="text-[var(--accent)]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">{feat.title}</h3>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS - New Sliding Cards Feature Added */}
      <motion.section 
        id="how-it-works" 
        className="py-[120px] px-6 flex flex-col items-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-16">
          Three Steps
        </div>

        <div className="flex flex-col md:flex-row items-start max-w-[960px] w-full gap-8 md:gap-4 relative">
          {[
            { num: "1", title: "Enter Your Numbers", desc: "Add your cash on hand and break down your monthly burn by category. Takes 60 seconds." },
            { num: "2", title: "See Your Truth", desc: "Instantly see your runway date, health score, and exactly which category is burning fastest." },
            { num: "3", title: "Make Better Decisions", desc: "Use scenario modeling and AI advice to find cuts, plan fundraising, and extend your runway." }
          ].map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex-1 flex flex-col relative px-4">
                <div className="font-mono text-[72px] font-extrabold text-[var(--border)] leading-none mb-4 select-none">
                  {step.num}
                </div>
                <h3 className="text-[18px] font-semibold text-[var(--text-primary)] mb-2 relative z-10">{step.title}</h3>
                <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6] relative z-10">{step.desc}</p>
              </div>
              {idx < 2 && (
                <div className="hidden md:flex items-center justify-center pt-8 px-2 text-[var(--text-muted)]">
                  <ArrowRight size={24} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.section>

      {/* SECTION 5: WHY RUNWAY */}
      <section id="why-runway" className="py-[120px] px-6 bg-[var(--bg-surface)] flex justify-center">
        <motion.div 
          className="max-w-[960px] w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Column */}
          <div className="flex flex-col pr-0 md:pr-8">
            <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-6">
              Why We Built This
            </div>
            <h2 className="text-[32px] md:text-[36px] font-semibold leading-[1.3] mb-8 text-[var(--text-primary)]">
              Spreadsheets lie. Runway tells the truth.
            </h2>
            <div className="flex flex-col gap-4 text-[14px] text-[var(--text-secondary)] leading-[1.6]">
              <p>Most runway calculators give you one number. We give you a diagnosis.</p>
              <p>Runway was built because founders kept making the same mistake — knowing their burn as one big number, not understanding which parts were fixable.</p>
              <p>The AI advisor doesn't give generic tips. It reads your exact numbers and tells you what to cut, when to raise, and whether you're default alive.</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-[var(--bg-elevated)] border border-[var(--border)] border-l-4 border-l-[var(--accent)] p-[32px] rounded-r-[var(--radius-md)]">
            <p className="text-[18px] text-[var(--text-primary)] italic leading-[1.7] mb-6">
              "The runway question isn't 'how long do I have.' It's 'what am I going to do about it.'"
            </p>
            <div className="text-[13px] text-[var(--text-muted)]">
              — Paul Graham, Y Combinator
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <motion.section 
        className="py-[120px] px-6 flex flex-col items-center text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-6">
          Ready?
        </div>
        <h2 className="text-[40px] md:text-[48px] font-bold mb-4">
          See your runway in 60 seconds.
        </h2>
        <p className="text-[14px] text-[var(--text-secondary)] mb-10">
          Free. No signup. No backend. Just the truth.
        </p>
        <button 
          onClick={() => navigate('/app')}
          className="bg-[var(--text-primary)] text-[var(--bg-base)] px-[36px] py-[14px] rounded-[var(--radius-sm)] text-[16px] font-medium hover:opacity-90 transition-opacity mb-6"
        >
          Launch Runway &rarr;
        </button>
        <p id="open-source" className="text-[12px] text-[var(--text-muted)]">
          Built for founders by founders. Open source on GitHub.
        </p>
      </motion.section>

      {/* FOOTER */}
      <footer className="h-[72px] border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between px-6 md:px-[48px] text-[12px] text-[var(--text-muted)] bg-[var(--bg-surface)]">
        <div className="font-mono font-semibold text-[14px] text-[var(--text-primary)] select-none order-1 sm:order-1 mt-4 sm:mt-0">
          runway
        </div>
        <div className="order-3 sm:order-2 mb-4 sm:mb-0 text-center">
          &copy; 2025 &middot; Your data never leaves your browser
        </div>
        <div className="order-2 sm:order-3 my-2 sm:my-0">
          <a href="#" className="hover:text-[var(--text-primary)] transition-colors">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
