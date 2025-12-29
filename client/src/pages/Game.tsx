import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight, 
  Activity, Ghost, Skull, ShieldAlert, Package, 
  Eye, Move, LogOut, RefreshCcw, Zap
} from "lucide-react";
import { Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import type { GameSession, GameStateResponse } from "@shared/schema";

export default function Game() {
  const { toast } = useToast();
  const [session, setSession] = useState<GameSession | null>(null);
  const [eventLog, setEventLog] = useState<string[]>([]);
  const [horrorFlash, setHorrorFlash] = useState(false);
  const [glitchIntensity, setGlitchIntensity] = useState(0);

  // Start game mutation
  const startMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", api.game.start.path);
      return res.json();
    },
    onSuccess: (data: GameSession) => {
      setSession(data);
      setEventLog([data.lastClue]);
    }
  });

  // Action mutation
  const actionMutation = useMutation({
    mutationFn: async ({ type, direction }: { type: string, direction?: string }) => {
      if (!session) return;
      const res = await apiRequest("POST", api.game.action.path, {
        sessionId: session.id,
        type,
        direction
      });
      return res.json() as Promise<GameStateResponse>;
    },
    onSuccess: (data) => {
      if (!data) return;
      setSession(data.session);
      setEventLog(prev => [data.event, ...prev].slice(0, 10));
      if (data.horrorTriggered) {
        setHorrorFlash(true);
        setGlitchIntensity(prev => prev + 0.1);
        setTimeout(() => setHorrorFlash(false), 300);
      }
      if (data.session.isGameOver) {
        toast({
          variant: "destructive",
          title: "FATALITY",
          description: "History has claimed another soul."
        });
      }
    }
  });

  useEffect(() => {
    if (glitchIntensity > 0) {
      const timer = setTimeout(() => setGlitchIntensity(prev => Math.max(0, prev - 0.01)), 100);
      return () => clearTimeout(timer);
    }
  }, [glitchIntensity]);

  if (!session) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black text-white p-4 relative overflow-hidden">
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
        
        <div className="max-w-md w-full text-center space-y-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="relative inline-block">
              <Skull className="w-24 h-24 text-red-700 mx-auto drop-shadow-[0_0_15px_rgba(185,28,28,0.5)]" />
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 5 }}
                className="absolute inset-0 text-red-500/20 blur-sm"
              >
                <Skull className="w-24 h-24 mx-auto" />
              </motion.div>
            </div>
            <h1 className="text-6xl font-display font-black tracking-tighter text-white drop-shadow-2xl">
              ANCIENT <span className="text-red-700">HORRORS</span>
            </h1>
            <p className="font-mono text-gray-500 text-sm tracking-widest uppercase">Chronicles of 824 AD</p>
          </motion.div>

          <div className="flex flex-col gap-4 w-full">
            <Button 
              onClick={() => startMutation.mutate()}
              disabled={startMutation.isPending}
              className="w-full h-20 bg-transparent hover:bg-red-950/20 border-2 border-red-900 text-red-500 font-display text-2xl uppercase tracking-[0.3em] transition-all duration-500 hover:shadow-[0_0_30px_rgba(153,27,27,0.4)] relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-red-900/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <span className="relative z-10">{startMutation.isPending ? "RESURRECTING..." : "DESCEND"}</span>
            </Button>
            
            <Link href="/wallpapers" className="w-full">
              <Button 
                variant="outline"
                className="w-full h-14 border border-red-900/30 text-red-900/60 hover:text-red-500 hover:border-red-500 font-mono uppercase tracking-widest text-xs"
              >
                <ImageIcon className="w-4 h-4 mr-2" /> Wallpaper Manifest
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black text-white relative overflow-hidden flex flex-col font-mono">
      {/* CRT Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none z-[60] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] opacity-20" />
      
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none z-[55] shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

      {/* Horror Flash */}
      <AnimatePresence>
        {horrorFlash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-red-900 z-[100] pointer-events-none mix-blend-color-dodge"
          />
        )}
      </AnimatePresence>

      {/* Top HUD */}
      <div className="p-6 border-b border-red-950/30 flex justify-between items-center bg-black/90 backdrop-blur-md z-40 relative">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-red-900 hover:text-red-500 gap-2 uppercase font-mono text-[10px] tracking-widest p-0 px-2 h-8">
              <ChevronLeft className="w-3 h-3" /> Back to Ritual
            </Button>
          </Link>
          <div className="h-4 w-[1px] bg-red-950/20" />
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-800">
              <Zap className="w-3 h-3 fill-current" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-black">Life Force</span>
            </div>
            <div className="w-48 h-1.5 bg-red-950/20 rounded-full overflow-hidden border border-red-900/10">
              <motion.div 
                animate={{ width: `${session.health}%` }}
                className="h-full bg-red-700 shadow-[0_0_10px_rgba(185,28,28,0.5)]"
              />
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <div className="text-[8px] uppercase tracking-[0.5em] text-red-900 mb-1 font-black">History Active</div>
          <div className="text-xs font-display font-black tracking-[0.2em] text-red-100 uppercase">{session.storyType?.replace('_', ' ')}</div>
        </div>

        <div className="flex gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSession(null)}
            className="text-red-900 hover:text-red-500 hover:bg-transparent transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Environment View */}
      <div className="flex-1 relative bg-[#050000] flex items-center justify-center overflow-hidden [perspective:1000px]">
        {/* Ground Plane (3D-ish) */}
        <div 
          className="absolute inset-x-0 bottom-0 h-1/2 bg-red-950/5 border-t border-red-900/10 origin-bottom [transform:rotateX(60deg)]"
          style={{ 
            backgroundPosition: `${-session.posX * 20}px ${-session.posY * 20}px`,
            backgroundImage: `radial-gradient(circle, rgba(153, 27, 27, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Player Representation (Real Human Being) */}
        <motion.div 
          className="absolute z-30 pointer-events-none"
          animate={{ 
            y: [0, -5, 0],
            scale: [1, 1.02, 1],
            x: session.posX * 5, // Subtle lateral shift based on pos
            z: session.posY * 5, // Subtle depth shift based on pos
          }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          <motion.div 
            className="relative group"
            animate={{ rotateY: session.posX * 2 }} // Rotate slightly when moving sides
            transition={{ type: "spring", stiffness: 100 }}
          >
            <div className="absolute -inset-4 bg-red-900/10 blur-2xl group-hover:bg-red-900/20 transition-all" />
            <div className="w-16 h-32 md:w-24 md:h-48 border border-red-950/20 bg-black/40 backdrop-blur-sm relative overflow-hidden flex flex-col [transform-style:preserve-3d] [transform:rotateY(0deg)_rotateX(5deg)] shadow-2xl">
              {/* Head */}
              <div className="h-1/4 w-full flex justify-center items-center pt-2">
                <div className="w-6 h-6 rounded-full border border-red-900/30 bg-black/60 shadow-[inset_0_0_10px_rgba(185,28,28,0.2)]" />
              </div>
              {/* Torso */}
              <div className="flex-1 w-full border-t border-red-900/10 p-2">
                 <div className="w-full h-full bg-gradient-to-b from-red-950/20 to-black/80" />
              </div>
              {/* Side Panels (3D Effect) */}
              <div className="absolute top-0 -left-[1px] w-[1px] h-full bg-red-900/20 [transform:rotateY(-90deg)]" />
              <div className="absolute top-0 -right-[1px] w-[1px] h-full bg-red-900/20 [transform:rotateY(90deg)]" />
              {/* Scanline overlay on player */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] opacity-20" />
            </div>
            <div className="mt-4 text-[8px] font-black text-red-900 uppercase tracking-[0.4em] text-center bg-black/40 px-2">Sovereign-Soul</div>
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        
        {/* Dynamic Shadow World */}
        <div 
          className="absolute inset-0 transition-all duration-[2000ms] ease-out opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-black to-black"
          style={{ 
            transform: `scale(${1 + Math.abs(session.posX + session.posY) * 0.05}) translate(${session.posX * 2}px, ${session.posY * 2}px)`,
            filter: `blur(${10 + glitchIntensity * 100}px)`
          }}
        />

        {/* Narrative Core */}
        <div className="relative z-10 max-w-2xl w-full px-8 text-center space-y-12">
          <motion.div 
            key={`${session.posX}-${session.posY}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-red-900/20 text-9xl font-black absolute inset-0 flex items-center justify-center select-none pointer-events-none tracking-tighter">
              {session.posX}:{session.posY}
            </div>
            
            <div className="relative bg-black/60 backdrop-blur-xl p-10 border border-red-950/20 shadow-2xl">
              <div className="absolute -top-3 left-6 px-3 bg-red-900 text-black text-[8px] font-black uppercase tracking-[0.3em]">Neural Feed</div>
              <p className="text-lg md:text-xl text-red-100 font-display leading-relaxed tracking-wide">
                {eventLog[0]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Action Interface */}
        <div className="absolute bottom-12 right-12 flex flex-col gap-6 z-50">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => actionMutation.mutate({ type: "explore" })}
            className="rounded-none w-14 h-14 border-red-900/30 hover:border-red-500 bg-black/80 hover:bg-red-950/10 transition-all duration-500"
          >
            <Eye className="w-6 h-6 text-red-800" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => actionMutation.mutate({ type: "run" })}
            className="rounded-none w-14 h-14 border-red-900/30 hover:border-red-500 bg-black/80 hover:bg-red-950/10 transition-all duration-500 group"
          >
            <RefreshCcw className="w-6 h-6 text-red-800 group-hover:rotate-180 transition-transform duration-700" />
          </Button>
        </div>
      </div>

      {/* Control Surface */}
      <div className="h-64 border-t border-red-950/30 bg-black/95 z-40 relative grid grid-cols-12 gap-0">
        {/* Navigation Grid */}
        <div className="col-span-4 border-r border-red-950/10 flex items-center justify-center p-8">
          <div className="grid grid-cols-3 gap-3 w-40">
            <div />
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "forward" })}
              className="w-12 h-12 rounded-none border-red-900/20 hover:border-red-500 hover:bg-red-950/10"
            >
              <ChevronUp className="w-5 h-5 text-red-900" />
            </Button>
            <div />
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "left" })}
              className="w-12 h-12 rounded-none border-red-900/20 hover:border-red-500 hover:bg-red-950/10"
            >
              <ChevronLeft className="w-5 h-5 text-red-900" />
            </Button>
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "backward" })}
              className="w-12 h-12 rounded-none border-red-900/20 hover:border-red-500 hover:bg-red-950/10"
            >
              <ChevronDown className="w-5 h-5 text-red-900" />
            </Button>
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "right" })}
              className="w-12 h-12 rounded-none border-red-900/20 hover:border-red-500 hover:bg-red-950/10"
            >
              <ChevronRight className="w-5 h-5 text-red-900" />
            </Button>
          </div>
        </div>

        {/* Narrative Flow */}
        <div className="col-span-8 p-8 overflow-hidden bg-gradient-to-r from-transparent to-red-950/5">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-red-950 mb-4 border-b border-red-950/20 pb-2">Historic Resonance Log</div>
          <div className="space-y-3 h-32 overflow-y-auto pr-4 scrollbar-hide">
            {eventLog.map((log, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1 - i * 0.2, x: 0 }}
                key={i} 
                className="text-[11px] font-mono text-red-300 leading-relaxed"
              >
                <span className="text-red-900 mr-3">[{824 - i}]</span> {log}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Death Sequence */}
      <AnimatePresence>
        {session.isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-red-950 z-[200] flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-12 max-w-lg"
            >
              <h2 className="text-8xl font-display font-black text-black tracking-tighter drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">ERASED</h2>
              <div className="h-0.5 w-full bg-black/20" />
              <p className="font-mono text-black text-sm uppercase tracking-[0.3em] font-black">Memory of 824 AD terminated</p>
              <Button 
                onClick={() => startMutation.mutate()}
                className="bg-black text-red-700 hover:bg-red-950 hover:text-red-100 rounded-none h-20 w-full text-2xl uppercase font-display border border-red-900/30 transition-all duration-700"
              >
                RE-SYNCHRONIZE
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
