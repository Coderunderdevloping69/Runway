import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function HoverTypingText({ className }) {
  const defaultText = "Survive.";
  const hoverText = "Die.";
  const [isHovered, setIsHovered] = useState(false);
  const [displayText, setDisplayText] = useState(defaultText);

  // Toggle every 2 seconds automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setIsHovered(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let targetText = isHovered ? hoverText : defaultText;
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setDisplayText(targetText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [isHovered, defaultText, hoverText]);

  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: -50 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.6 }}
      className={className}
      style={{ cursor: 'crosshair' }}
    >
      <span className={isHovered ? "text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" : "text-green-500 drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]"}>
        {displayText}
      </span>
      <motion.span 
        animate={{ opacity: [1, 0] }} 
        transition={{ repeat: Infinity, duration: 0.8 }}
        className={isHovered ? "text-red-500" : "text-green-500"}
      >
        _
      </motion.span>
    </motion.div>
  );
}
