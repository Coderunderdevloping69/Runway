import BlurText from './ui/BlurText';
import HoverTypingText from './ui/HoverTypingText';
import FaultyTerminal from './ui/FaultyTerminal';

export default function Onboarding({ onComplete }) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden z-50 bg-[var(--bg-base)]">

      {/* Background FaultyTerminal */}
      <div className="absolute inset-0 z-0 opacity-40">
        <FaultyTerminal
          scale={2.2}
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
              className="text-4xl md:text-6xl font-mono font-bold tracking-tight text-black drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] justify-center"
            />
            <BlurText
              text="Extend your runway."
              delay={50}
              className="text-4xl md:text-6xl font-mono font-bold tracking-tight text-black drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] justify-center"
            />
            <HoverTypingText
              defaultText="Survive."
              hoverText="Die."
              className="text-4xl md:text-6xl font-mono font-bold tracking-tight text-black drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] justify-center"
            />
          </div>

          <p className="text-[var(--text-primary)] font-mono text-sm md:text-base uppercase tracking-widest bg-black/60 px-6 py-3 rounded-lg backdrop-blur-md border border-white/10 shadow-xl">
            Take control of your startup's financial future.
          </p>

          <button
            onClick={() => onComplete({ cash: 5000000, burn: 500000 })}
            className="mt-8 px-10 py-5 bg-[var(--accent)] hover:bg-blue-600 text-white font-mono font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_50px_rgba(37,99,235,0.6)] hover:scale-[1.05] flex items-center gap-3"
          >
            INITIALIZE DASHBOARD
            <span className="text-xl">→</span>
          </button>

          <p className="text-[10px] text-[var(--text-muted)] font-mono text-center mt-2 opacity-70">
            All data is processed strictly in your local browser.
          </p>
        </div>
      </div>
    </div>
  );
}
