// Claude API integration for AI board member
import { useState, useCallback, useRef } from 'react';

const SYSTEM_PROMPT = `You are a senior startup board member and experienced VC. Give brutally honest, specific, tactical financial advice in exactly 3 sentences. Never motivational. Never generic. Always specific to the numbers given. No pleasantries.`;

export default function useClaudeAdvisor() {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const cacheRef = useRef(new Map());
  const historyRef = useRef([]);

  const getAdvice = useCallback(async (context) => {
    const apiKey = localStorage.getItem('claude_api_key') || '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';
    if (!apiKey) {
      setResponse("Set up your API key in Settings to get AI board member advice.");
      return;
    }

    // Build cache key from context
    const cacheKey = `${context.triggerReason}_${Math.floor(context.cashRemaining / 100000)}`;
    
    // Check cache
    if (cacheRef.current.has(cacheKey)) {
      setResponse(cacheRef.current.get(cacheKey));
      return;
    }

    setIsLoading(true);
    
    const userMessage = `Cash: ₹${context.cashRemaining}, Monthly Burn: ₹${context.monthlyBurn}, 
Runway: ${context.runwayMonths} months, ends ${context.runwayEndDate},
Health Score: ${context.score}/100, Team: ${context.teamSize} people,
Burn breakdown: ${context.burnBreakdownString}
Trigger: ${context.triggerReason}
Give specific tactical advice.`;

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
            { role: 'system', content: SYSTEM_PROMPT },
            ...historyRef.current.slice(-4),
            { role: 'user', content: userMessage }
          ],
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${res.status}`);
      }

      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || "I'm speechless. That's how bad things are.";
      
      // Cache response
      cacheRef.current.set(cacheKey, text);
      if (cacheRef.current.size > 20) {
        const firstKey = cacheRef.current.keys().next().value;
        cacheRef.current.delete(firstKey);
      }
      
      // Add to history
      historyRef.current.push(
        { role: 'user', content: userMessage },
        { role: 'assistant', content: text }
      );
      if (historyRef.current.length > 10) {
        historyRef.current = historyRef.current.slice(-10);
      }
      
      setResponse(text);
    } catch (err) {
      console.error('Claude API error:', err);
      setResponse(getFallbackAdvice(context));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { response, isLoading, getAdvice, setResponse };
}

// Fallback advice when API is unavailable
function getFallbackAdvice(context) {
  const { runwayMonths, situation } = context;
  
  const advice = {
    safe: [
      "You've got breathing room. Use it wisely — most founders waste their safe months. Ship faster.",
      "Don't get comfortable. Runway is a countdown, not a savings account. What's your path to revenue?",
      "Good position. Now is when you should be hiring carefully and building moat. Not celebrating.",
    ],
    warning: [
      "12 months sounds like a lot until it's 6. Start your fundraise NOW, not when you're desperate.",
      "Cut the nice-to-haves. Every rupee not spent on core product or sales is wasted. Be ruthless.",
      "You're entering the zone where most startups die — not from one big mistake, but from a hundred small ones.",
    ],
    danger: [
      "Red alert. You need to either raise, cut costs by 40%, or find revenue in the next 60 days. Pick one.",
      "Stop building features nobody asked for. Talk to 10 customers today. Find the ones willing to pay.",
      "Fire fast, hire never. Your burn rate is your enemy. Every person needs to be 10x their cost.",
    ],
    critical: [
      "This is it. You have weeks, not months. Default alive or default dead — which are you?",
      "Cut to the bone. Keep only the people who can close deals or ship code. Everyone else goes today.",
      "Call every investor you've ever met. Be honest about your situation. Some VCs respect desperation.",
    ],
    terminal: [
      "You're done unless something changes in the next 2 weeks. Do you have a plan B?",
      "Time to consider: acqui-hire, pivot, or graceful shutdown. The worst thing is a slow, painful death.",
      "One last shot: go find a customer willing to pay upfront. Annual contract. Today. Not tomorrow.",
    ],
  };

  const state = runwayMonths > 12 ? 'safe' : 
                runwayMonths > 6 ? 'warning' :
                runwayMonths > 3 ? 'danger' :
                runwayMonths > 1 ? 'critical' : 'terminal';
  
  const options = advice[state] || advice.warning;
  return options[Math.floor(Math.random() * options.length)];
}
