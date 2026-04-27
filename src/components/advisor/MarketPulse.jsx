import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

const FALLBACK_DATA = [
  { sentiment: 'negative', text: 'VC funding in India down 34% this quarter' },
  { sentiment: 'neutral', text: 'SaaS multiples stabilizing after 2024 correction' },
  { sentiment: 'positive', text: 'AI-first startups attracting pre-seed at higher valuations' }
];

export default function MarketPulse() {
  const [pulse, setPulse] = useState(FALLBACK_DATA);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPulse = async () => {
    setIsLoading(true);
    const apiKey = localStorage.getItem('claude_api_key') || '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';
    
    if (!apiKey) {
      setPulse(FALLBACK_DATA);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.href,
          'X-Title': 'The Last 90 Days',
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            { 
              role: 'system', 
              content: 'Return a JSON array of 3 objects {sentiment: "positive"|"neutral"|"negative", text: "string max 12 words"} representing current real-world startup market conditions. Output JSON ONLY, no other text.'
            },
            { role: 'user', content: 'Get latest market pulse.' }
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content || "";
        const jsonMatch = content.match(/\[.*\]/s);
        if (jsonMatch) {
          setPulse(JSON.parse(jsonMatch[0]));
        }
      }
    } catch (e) {
      console.error(e);
      setPulse(FALLBACK_DATA);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPulse();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <label className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">MARKET PULSE</label>
        <button onClick={fetchPulse} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" disabled={isLoading}>
          <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {pulse.map((item, i) => {
          const color = item.sentiment === 'positive' ? 'var(--accent-success)' : 
                        item.sentiment === 'negative' ? 'var(--accent-danger)' : 
                        'var(--text-muted)';
          return (
            <div key={i} className="flex gap-3 items-start">
              <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} />
              <span className="text-sm text-[var(--text-primary)] leading-tight">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
