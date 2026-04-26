
import React from 'react';

export function AnimatedCounter({ value, duration = 2, suffix = '' }: { value: number, duration?: number, suffix?: string }) {
  const [displayValue, setDisplayValue] = React.useState(0);
  
  React.useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setDisplayValue(end);
      return;
    }
    
    // Total number of steps
    const totalFrames = duration * 60;
    const increment = (end - start) / totalFrames;
    let currentFrame = 0;
    
    const timer = setInterval(() => {
      currentFrame++;
      start += increment;
      setDisplayValue(Math.floor(start));
      
      if (currentFrame >= totalFrames) {
        setDisplayValue(end);
        clearInterval(timer);
      }
    }, 1000 / 60);
    
    return () => clearInterval(timer);
  }, [value, duration]);
  
  return <span>{displayValue}{suffix}</span>;
}
