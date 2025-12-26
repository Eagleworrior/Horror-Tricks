import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight, 
  Activity, Ghost, Skull, ShieldAlert, Package, 
  Eye, Move, LogOut, RefreshCcw
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import type { GameSession, GameStateResponse } from "@shared/schema";

export default function Game() {
  const { toast } = useToast();
  const [session, setSession] = useState<GameSession | null>(null);
  const [eventLog, setEventLog] = useState<string[]>([]);
  const [horrorFlash, setHorrorFlash] = useState(false);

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
      setEventLog(prev => [data.event, ...prev].slice(0, 5));
      if (data.horrorTriggered) {
        setHorrorFlash(true);
        setTimeout(() => setHorrorFlash(false), 500);
      }
      if (data.session.isGameOver) {
        toast({
          variant: "destructive",
          title: "GAME OVER",
          description: "You have perished in the echoes."
        });
      }
    }
  });

  if (!session) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black text-white p-4">
        <div className="max-w-md w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <Skull className="w-20 h-20 text-red-600 mx-auto animate-pulse" />
            <h1 className="text-4xl font-display font-black tracking-tighter">FOREST OF ECHOES</h1>
            <p className="font-mono text-gray-500">The house remembers every step.</p>
          </motion.div>
          <Button 
            onClick={() => startMutation.mutate()}
            disabled={startMutation.isPending}
            className="w-full h-16 bg-red-950 hover:bg-red-900 border-red-800 text-white font-display text-xl uppercase tracking-widest"
          >
            {startMutation.isPending ? "Awakening..." : "Enter the Nightmare"}
          </Button>
        </div>
      </div>
    );
  }

  const posX = session.posX;
  const posY = session.posY;

  return (
    <div className="h-screen w-full bg-black text-white relative overflow-hidden flex flex-col">
      <AnimatePresence>
        {horrorFlash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-red-600 z-50 pointer-events-none mix-blend-overlay"
          />
        )}
      </AnimatePresence>

      {/* Top HUD */}
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/80 backdrop-blur-sm z-40">
        <div className="flex items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-600 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-widest text-gray-500">Sanity</span>
            </div>
            <Progress value={session.health} className="h-1 w-32 bg-gray-900" />
          </div>
        </div>
        <div className="text-center">
          <div className="text-[10px] font-mono uppercase text-gray-600">Location</div>
          <div className="text-sm font-display font-bold tracking-widest">{session.location}</div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setSession(null)}
          className="text-gray-600 hover:text-white"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>

      {/* Main Viewport */}
      <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
        {/* Dynamic Room Visualizer (Abstract) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="w-full h-full transition-all duration-1000 ease-in-out opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"
            style={{ 
              transform: `scale(${1 + Math.abs(posX + posY) * 0.1}) translate(${posX * 10}px, ${posY * 10}px)`,
              filter: `blur(${horrorFlash ? '20px' : '4px'})`
            }}
          />
        </div>

        {/* 3D-ish Movement Indicator */}
        <div className="relative z-10 text-center space-y-4">
          <motion.div 
            key={`${posX}-${posY}`}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="font-mono text-gray-700 text-[100px] font-black pointer-events-none select-none"
          >
            {posX}:{posY}
          </motion.div>
          
          <div className="bg-black/40 backdrop-blur-md p-6 border border-white/5 max-w-sm mx-auto">
            <p className="text-sm font-mono text-gray-300 italic leading-relaxed">
              {eventLog[0]}
            </p>
          </div>
        </div>

        {/* Interaction Prompts */}
        <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col gap-4">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => actionMutation.mutate({ type: "explore" })}
            className="rounded-full w-12 h-12 border-white/20 hover:border-white/50 bg-black/50"
          >
            <Eye className="w-5 h-5" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => actionMutation.mutate({ type: "pick" })}
            className="rounded-full w-12 h-12 border-white/20 hover:border-white/50 bg-black/50"
          >
            <Package className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="p-8 border-t border-white/10 bg-black/90 z-40">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-12 items-center">
          {/* Movement Pad */}
          <div className="grid grid-cols-3 gap-2 w-32 mx-auto">
            <div />
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "forward" })}
              className="w-10 h-10 border-white/10 hover:bg-white/5"
            >
              <ChevronUp className="w-6 h-6" />
            </Button>
            <div />
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "left" })}
              className="w-10 h-10 border-white/10 hover:bg-white/5"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "backward" })}
              className="w-10 h-10 border-white/10 hover:bg-white/5"
            >
              <ChevronDown className="w-6 h-6" />
            </Button>
            <Button 
              size="icon" 
              variant="outline"
              disabled={actionMutation.isPending || session.isGameOver}
              onClick={() => actionMutation.mutate({ type: "move", direction: "right" })}
              className="w-10 h-10 border-white/10 hover:bg-white/5"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Action Log */}
          <div className="space-y-2 border-l border-white/10 pl-8 h-24 overflow-hidden">
            <div className="text-[10px] font-mono uppercase text-gray-600 mb-2">Neural Echoes</div>
            {eventLog.slice(1).map((log, i) => (
              <div key={i} className="text-[10px] font-mono text-gray-500 opacity-50 truncate">
                &gt; {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Game Over Screen */}
      <AnimatePresence>
        {session.isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black z-[100] flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <Ghost className="w-24 h-24 text-red-900 mx-auto" />
              <h2 className="text-6xl font-display font-black text-white tracking-tighter">YOU DIED</h2>
              <p className="font-mono text-gray-500">Your echo has been lost to the forest.</p>
              <Button 
                onClick={() => startMutation.mutate()}
                className="bg-white text-black hover:bg-gray-200 px-12 py-6 text-xl uppercase font-display"
              >
                Try Again
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
