import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 200);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("relative inline-block", className)}>
      <span className={cn("relative z-10", isGlitching && "opacity-80")}>{text}</span>
      {isGlitching && (
        <>
          <span className="absolute top-0 left-[2px] -z-10 text-red-500 opacity-70 clip-path-polygon animate-pulse">
            {text}
          </span>
          <span className="absolute top-0 -left-[2px] -z-10 text-cyan-500 opacity-70 clip-path-polygon animate-pulse animation-delay-75">
            {text}
          </span>
        </>
      )}
    </div>
  );
}
