import React, { useRef } from 'react';
import { ChevronDown, Activity, Cpu, Shield, Star, LineChart, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import SoftAurora from '../components/ui/SoftAurora';
import { motion, useScroll, useTransform } from 'framer-motion';

const features = [
  { icon: <Activity />, title: "Real-Time Trajectory", desc: "Monitor live burn rates against runway decay. Our deterministic models adapt instantly to your cash position." },
  { icon: <Cpu />, title: "AI Advisor Engine", desc: "Contextual insights driven by hard data. Receive actionable survival strategies when runway thresholds drop." },
  { icon: <Shield />, title: "Scenario Modeling", desc: "Stress-test your financial model. Apply percentage-based burn reductions to visualize alternate survival timelines." },
  { icon: <LineChart />, title: "Cash Flow Prediction", desc: "Advanced forecasting algorithms that project your absolute zero-cash date based on historical spending velocity." },
  { icon: <FileText />, title: "Automated Reporting", desc: "Generate investor-ready survival plans and runway analysis decks with a single click." }
];

export default function Index() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <div 
      className="relative min-h-screen w-full bg-black text-white overflow-x-hidden"
      style={{ fontFamily: '"General Sans", sans-serif' }}
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
      />
      
      {/* 50% Black Overlay */}
      <div className="fixed inset-0 bg-black/60 z-[1] backdrop-blur-[2px]" />

      {/* Background SoftAurora layered over the video and overlay */}
      <div className="fixed inset-0 z-[2] mix-blend-screen opacity-70">
        <SoftAurora
          speed={0.6}
          scale={1.8}
          brightness={1.0}
          color1="#f7f7f7"
          color2="#e100ff"
          noiseFrequency={1.5}
          noiseAmplitude={2}
          bandHeight={0.5}
          bandSpread={1.1}
          octaveDecay={0.1}
          layerOffset={0}
          colorSpeed={1.0}
          enableMouseInteraction={true}
          mouseInfluence={0.1}
        />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 w-full flex flex-col pointer-events-none">
        
        {/* Navbar */}
        <nav className="w-full flex justify-between items-center px-6 md:px-[120px] py-[20px] absolute top-0 left-0 z-50 pointer-events-auto">
          {/* Left: Logo & Links */}
          <div className="flex items-center gap-[60px]">
            {/* Logo Placeholder */}
            <div className="text-white text-xl font-bold tracking-widest uppercase flex items-center h-[25px]">
              RUNWAY
            </div>
            
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-[30px]">
              {['About Us', 'Features', 'Testimonials', 'Pricing'].map((item) => (
                <div key={item} className="flex items-center cursor-pointer group">
                  <span className="text-[14px] font-medium text-white group-hover:text-white/80 transition-colors">
                    {item}
                  </span>
                  <ChevronDown className="ml-[14px] w-[14px] h-[14px] text-white group-hover:text-white/80 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Waitlist Button */}
          <div className="relative rounded-full p-[0.6px] bg-white/20 hover:bg-white/30 transition-colors cursor-pointer overflow-hidden group">
            {/* Subtle glow streak on top edge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50 blur-[1px]" />
            <div className="bg-black rounded-full px-[29px] py-[11px] relative z-10">
              <span className="text-white text-[14px] font-medium block">
                Access Terminal
              </span>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="min-h-screen flex flex-col items-center pt-[200px] md:pt-[280px] pb-[102px] px-6 pointer-events-auto">
          <div className="flex flex-col items-center gap-[40px] w-full max-w-4xl mx-auto text-center mt-8">
            
            {/* Badge */}
            <div className="flex items-center gap-2 rounded-[20px] bg-white/10 border border-white/20 px-4 py-2 backdrop-blur-sm">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-[13px] font-medium text-white/60">
                System Status: <span className="text-white">Terminal Online</span>
              </span>
            </div>

            {/* Heading & Subtitle Container */}
            <div className="flex flex-col items-center gap-[24px]">
              {/* Heading */}
              <h1 
                className="text-[40px] md:text-[64px] font-medium leading-[1.1] max-w-[800px] text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(144.5deg, #ffffff 28%, rgba(255,255,255,0.3) 115%)'
                }}
              >
                Financial Clarity at the Speed of Thought
              </h1>

              {/* Subtitle */}
              <p className="text-[16px] md:text-[18px] font-normal text-white/70 max-w-[680px]">
                Powering seamless survival for founders who move with purpose. Model scenarios, predict cash flow decay, and extend your startup's lifespan with precision.
              </p>
            </div>

            {/* CTA Button */}
            <Link to="/app" className="relative rounded-full p-[0.6px] bg-white/30 hover:bg-white/50 transition-colors cursor-pointer overflow-hidden group">
              {/* Subtle glow streak on top edge */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80 blur-[1px]" />
              <div className="bg-white rounded-full px-[36px] py-[14px] relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-shadow">
                <span className="text-black text-[15px] font-semibold block">
                  Launch Dashboard
                </span>
              </div>
            </Link>

          </div>
        </main>

        {/* Vertical Slide Features Section */}
        <div className="flex flex-col w-full pointer-events-auto relative z-10 bg-black/20">
          <div className="py-24 text-center">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">
              Command Your Runway
            </h2>
            <p className="text-white/50 max-w-xl text-lg font-light mx-auto">
              Enterprise-grade tools built specifically for early-stage founders to map financial trajectories.
            </p>
          </div>

          {features.map((feat, i) => (
            <motion.section 
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="min-h-screen flex items-center justify-center px-6 md:px-24 border-t border-white/5"
            >
              <div className={`flex flex-col md:flex-row items-center gap-16 md:gap-32 max-w-6xl w-full ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Text Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto md:mx-0 mb-8 border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                    {React.cloneElement(feat.icon, { className: "w-10 h-10 text-white/90" })}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-medium mb-6 leading-tight">{feat.title}</h3>
                  <p className="text-xl text-white/50 leading-relaxed font-light">{feat.desc}</p>
                </div>

                {/* Visual Placeholder for Slide (Can be replaced with an image later) */}
                <div className="flex-1 w-full aspect-square md:aspect-[4/3] rounded-[40px] bg-gradient-to-tr from-white/5 to-white/10 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center justify-center">
                  <div className="text-white/20 font-medium tracking-widest uppercase text-sm">
                    Interactive Preview
                  </div>
                </div>

              </div>
            </motion.section>
          ))}
        </div>

        {/* Reviews Section */}
        <section className="py-24 px-6 relative z-10 bg-black/60 backdrop-blur-xl border-t border-white/5 pointer-events-auto">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-16">
              Trusted by operators
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { quote: "Runway completely changed how we view our burn rate. We spotted a critical 45-day cash gap two months before it happened.", name: "Sarah Jenkins", role: "CEO, Vertex AI" },
                { quote: "The scenario modeler is unmatched. Being able to stress test a 15% headcount reduction in real-time saved our Series A.", name: "Marcus Aurelio", role: "Founder, Bloom" },
                { quote: "It’s like having a fractional CFO who never sleeps. The UI is stunning, and the deterministic math is bulletproof.", name: "David Chen", role: "Co-Founder, Synapse" }
              ].map((review, i) => (
                <div key={i} className="bg-black border border-white/10 rounded-2xl p-8 text-left flex flex-col justify-between hover:border-white/20 transition-colors">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-white text-white" />)}
                    </div>
                    <p className="text-[15px] leading-relaxed text-white/80 mb-8">
                      "{review.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-medium text-sm text-white">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium">{review.name}</h4>
                      <p className="text-xs text-white/50">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center border-t border-white/10 bg-black relative z-10 pointer-events-auto">
          <p className="text-xs text-white/40">© 2026 The Last 90 Days. All rights reserved.</p>
        </footer>

      </div>
    </div>
  );
}
