import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CreatureCardProps {
  name: string;
  description: string;
  dangerLevel: number; // 1-5
  icon: React.ReactNode;
  delay?: number;
}

export function CreatureCard({ name, description, dangerLevel, icon, delay = 0 }: CreatureCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group relative bg-secondary/30 border border-white/10 p-6 hover:border-primary/50 transition-colors duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="font-mono text-6xl font-bold text-white leading-none">
          {name.charAt(0)}
        </span>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 origin-left">
          {icon}
        </div>
        
        <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        
        <p className="text-sm text-gray-400 font-body leading-relaxed mb-6 flex-grow">
          {description}
        </p>
        
        <div className="flex items-center gap-2 mt-auto">
          <span className="text-xs font-mono text-gray-500 uppercase">Threat Level</span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "w-1.5 h-1.5 rounded-full", 
                  i < dangerLevel ? "bg-red-600 shadow-[0_0_5px_rgba(220,38,38,0.8)]" : "bg-gray-800"
                )}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Hover effect gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}
