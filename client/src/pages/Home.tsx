import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Eye, Ghost, Hammer, Brain, Activity, Mic, Map, ShieldAlert, Skull, Trees, Users, Play, Milestone, BarChart } from "lucide-react";
import { Section, revealVariants, staggerContainer } from "@/components/Section";
import { GlitchText } from "@/components/GlitchText";
import { SubscribeForm } from "@/components/SubscribeForm";
import { CreatureCard } from "@/components/CreatureCard";
import { cn } from "@/lib/utils";

export default function Home() {
  const scrollRef = useRef(null);
  
  const scrollToSignup = () => {
    document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-red-900 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-display font-bold tracking-widest uppercase">
          Forest of <span className="text-red-500">Echoes</span>
        </div>
        <button 
          onClick={scrollToSignup}
          className="hidden md:block px-4 py-2 border border-white/50 font-mono text-xs uppercase hover:bg-white hover:text-black transition-colors"
        >
          Join Waitlist
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Dark Forest Background */}
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop" 
            alt="Dark mysterious misty forest" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/80 z-20" />
        </div>

        <div className="relative z-30 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-black text-white mb-6 tracking-tighter text-shadow-glow">
              <GlitchText text="FOREST OF" /> <br/>
              <span className="text-red-600">ECHOES</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-2xl text-gray-300 font-light tracking-wide max-w-2xl mx-auto mb-10 font-mono"
          >
            Run, hide, craft, survive… the forest <span className="text-red-500 font-bold italic">remembers</span>.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            onClick={scrollToSignup}
            className="group relative px-8 py-4 bg-transparent border border-white/30 text-white font-display uppercase tracking-widest overflow-hidden transition-all hover:border-red-500"
          >
            <div className="absolute inset-0 w-0 bg-red-900/50 transition-all duration-[250ms] ease-out group-hover:w-full opacity-0 group-hover:opacity-100" />
            <span className="relative flex items-center gap-2 group-hover:text-white transition-colors">
              Enter the Nightmare <ArrowDown className="w-4 h-4" />
            </span>
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 opacity-50"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </header>

      {/* The Problem / Market */}
      <Section className="bg-background">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={revealVariants} className="space-y-6">
            <h2 className="text-4xl font-display font-bold text-white">
              The Genre is <span className="text-red-500">Awake</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Survival horror is experiencing a renaissance. Players are tired of jump scares—they want <strong className="text-white">atmosphere</strong>. They crave systems that challenge them, not just startle them.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              While titles like Phasmophobia and Outlast have set the stage, mobile and cross-platform gamers are left in the dark. <span className="font-display text-white uppercase tracking-wider">Forest of Echoes</span> fills the void with console-quality terror in your pocket.
            </p>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-mono font-bold text-primary">240%</div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">YoY Genre Growth</div>
              </div>
              <div>
                <div className="text-3xl font-mono font-bold text-primary">3M+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Waitlist Targets</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={revealVariants} className="relative aspect-video bg-black/50 border border-white/10 overflow-hidden group">
             {/* Spooky corridor image */}
             <img 
               src="https://pixabay.com/get/g7d13fea22c2f2ad22c1b27f9a03571bcd9a6d6a7a62d011df001f876c80ff7715bc9705c64981d36968b9b5658ef5b950e31e6eca7c6f9792af39017806f84a1_1280.jpg" 
               alt="Dark corridor horror atmosphere" 
               className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
             />
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                 <Play className="w-6 h-6 text-white ml-1 fill-white" />
               </div>
             </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* The Solution / Core Concept */}
      <Section className="bg-secondary/20 border-t border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] mb-4 block">Core Concept</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Next-Gen Survival Horror</h2>
          <p className="text-gray-400">
            A relentless psychological thriller powered by dynamic AI that learns your fears.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: <Trees className="w-8 h-8" />, 
              title: "Procedural Zones", 
              desc: "The forest shifts layout every time you die. No two runs are the same." 
            },
            { 
              icon: <Brain className="w-8 h-8" />, 
              title: "Adaptive AI", 
              desc: "The entities learn from your playstyle. Hide too much? They'll check the closets." 
            },
            { 
              icon: <Hammer className="w-8 h-8" />, 
              title: "Survival Crafting", 
              desc: "Scavenge resources to build traps, barricades, and ritual wards to survive the night." 
            },
            { 
              icon: <Ghost className="w-8 h-8" />, 
              title: "5s Respawn", 
              desc: "Death is not the end, but a setback. Quick restart keeps the tension high." 
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 border border-white/10 p-6 hover:bg-white/5 transition-colors group"
            >
              <div className="text-white/50 mb-4 group-hover:text-primary transition-colors">{feature.icon}</div>
              <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-500 font-mono">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Gameplay Loop */}
      <Section className="bg-black relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')]" />
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] mb-4 block">The Loop</span>
            <h2 className="text-4xl font-display font-bold mb-8">Survive until Dawn</h2>
            
            <div className="space-y-8 relative pl-8 border-l border-white/10">
              {[
                { title: "Explore", desc: "Navigate the dense fog and uncover the dark history of the Echoes." },
                { title: "Scavenge", desc: "Find scraps, batteries, and ritual components. Resources are scarce." },
                { title: "Solve", desc: "Decipher arcane puzzles to unlock safe zones and truth." },
                { title: "Evade", desc: "You cannot kill them. You can only slow them down." }
              ].map((step, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-black border border-white/30 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  </div>
                  <h4 className="text-xl font-bold font-display text-white mb-1">{step.title}</h4>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-20 animate-pulse" />
            <div className="relative border border-white/10 bg-black/80 p-1">
               {/* Gameplay screenshot - spooky cabin */}
               <img 
                 src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop" 
                 alt="Gameplay screenshot" 
                 className="w-full grayscale hover:grayscale-0 transition-all duration-1000"
               />
               
               {/* UI Overlay Mockup */}
               <div className="absolute top-6 left-6 flex gap-2">
                 <div className="h-1.5 w-24 bg-gray-800 rounded-full overflow-hidden">
                   <div className="h-full bg-white w-3/4" />
                 </div>
                 <Heartbeat />
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* The Horror Grid */}
      <Section className="bg-background">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            The <span className="text-red-600">Entities</span>
          </h2>
          <p className="font-mono text-gray-500 max-w-2xl mx-auto">
            They do not sleep. They do not eat. They only hunt.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CreatureCard 
            name="The Warden" 
            description="A towering specter that patrols the main paths. Its lantern light burns sanity."
            dangerLevel={3}
            icon={<Eye className="w-10 h-10" />}
            delay={0.1}
          />
          <CreatureCard 
            name="Mourning Chorus" 
            description="Swarming shades that weep loudly. They are blind but react to sound."
            dangerLevel={2}
            icon={<Users className="w-10 h-10" />}
            delay={0.2}
          />
          <CreatureCard 
            name="The Rootbound" 
            description="Husks entangled in vines. They blend into the trees and grab passing prey."
            dangerLevel={4}
            icon={<Trees className="w-10 h-10" />}
            delay={0.3}
          />
          <CreatureCard 
            name="Mirror Child" 
            description="It mimics your movement until you look away. Then it strikes."
            dangerLevel={5}
            icon={<Ghost className="w-10 h-10" />}
            delay={0.4}
          />
          <CreatureCard 
            name="The Bellwoman" 
            description="A ritual stalker summoned by excessive noise. Rings a bell before attacking."
            dangerLevel={4}
            icon={<Mic className="w-10 h-10" />}
            delay={0.5}
          />
          <CreatureCard 
            name="Harrow Dogs" 
            description="Fast, quadrupedal hunters that track your scent. Use water to lose them."
            dangerLevel={3}
            icon={<Activity className="w-10 h-10" />}
            delay={0.6}
          />
        </div>
      </Section>

      {/* Roadmap */}
      <Section className="bg-secondary/10 border-y border-white/5">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-display font-bold mb-6">Development Roadmap</h2>
            <p className="text-gray-400 mb-6">
              We are building in public. Join our Discord to influence the direction of the game.
            </p>
            <div className="p-6 border border-white/10 bg-black/40">
               <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                 <ShieldAlert className="w-5 h-5 text-primary" /> Current Status
               </h4>
               <p className="font-mono text-sm text-gray-400">
                 Phase: <span className="text-white">Vertical Slice</span><br/>
                 Build: <span className="text-white">v0.4.2</span><br/>
                 Next Milestone: <span className="text-white">Public Alpha</span>
               </p>
            </div>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
            {[
              { phase: "Prototype", status: "Complete", items: ["Core Movement", "Basic AI", "First Map"] },
              { phase: "Alpha", status: "In Progress", items: ["Crafting System", "3 Enemy Types", "Sanity Mechanics"], active: true },
              { phase: "Beta", status: "Q4 2024", items: ["Multiplayer Co-op", "Full Story Mode", "Console Porting"] },
              { phase: "Launch", status: "2025", items: ["Global Release", "Season 1 Content", "Map Editor"] }
            ].map((item, i) => (
              <div key={i} className={cn("relative p-6 border", item.active ? "border-primary/50 bg-primary/5" : "border-white/5 bg-white/5")}>
                {item.active && <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />}
                <div className="text-xs font-mono uppercase text-gray-500 mb-2">{item.status}</div>
                <h3 className="text-xl font-display font-bold mb-4">{item.phase}</h3>
                <ul className="space-y-2">
                  {item.items.map((li, j) => (
                    <li key={j} className="text-sm text-gray-400 flex items-center gap-2">
                      <div className="w-1 h-1 bg-gray-600 rounded-full" /> {li}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team & Ask */}
      <Section className="bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold mb-12">The Architects of Fear</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gray-800 rounded-full mb-4 overflow-hidden border border-white/20">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="Norman" className="w-full h-full object-cover grayscale" />
              </div>
              <h3 className="font-bold text-white">Norman</h3>
              <p className="text-xs font-mono text-primary uppercase">Strategy & Vision</p>
            </div>
            
             <div className="text-center opacity-50">
              <div className="w-24 h-24 mx-auto bg-black rounded-full mb-4 flex items-center justify-center border border-white/10 border-dashed">
                <Users className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="font-bold text-white">Role Open</h3>
              <p className="text-xs font-mono text-gray-500 uppercase">Lead Artist</p>
            </div>
            
             <div className="text-center opacity-50">
              <div className="w-24 h-24 mx-auto bg-black rounded-full mb-4 flex items-center justify-center border border-white/10 border-dashed">
                <Users className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="font-bold text-white">Role Open</h3>
              <p className="text-xs font-mono text-gray-500 uppercase">Audio Engineer</p>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Investment Opportunity</h3>
            <p className="text-gray-400 mb-6">
              We are seeking seed funding to expand our core team and bring the nightmare to life.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-black/50">
                <div className="text-xl font-bold text-white">Seed</div>
                <div className="text-[10px] uppercase text-gray-500">Stage</div>
              </div>
              <div className="p-3 bg-black/50">
                <div className="text-xl font-bold text-white">$450k</div>
                <div className="text-[10px] uppercase text-gray-500">Target</div>
              </div>
              <div className="p-3 bg-black/50">
                <div className="text-xl font-bold text-white">12mo</div>
                <div className="text-[10px] uppercase text-gray-500">Runway</div>
              </div>
              <div className="p-3 bg-black/50">
                <div className="text-xl font-bold text-white">PC/Mobile</div>
                <div className="text-[10px] uppercase text-gray-500">Platform</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Newsletter / Footer */}
      <Section id="signup" className="bg-gradient-to-b from-black to-red-950/20 pt-32 pb-40">
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Skull className="w-16 h-16 text-primary mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Join the <span className="text-red-500">Ritual</span>
            </h2>
            <p className="text-gray-400 mb-10 font-mono">
              Sign up for exclusive development updates, playtest invites, and lore drops.
            </p>
            
            <SubscribeForm />
          </motion.div>
        </div>
        
        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-black py-8">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono">
            <div>&copy; 2024 Forest of Echoes. All rights reserved.</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Discord</a>
              <a href="#" className="hover:text-white transition-colors">Press Kit</a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Heartbeat() {
  return (
    <div className="flex items-center gap-1">
      <Activity className="w-4 h-4 text-red-600 animate-pulse" />
    </div>
  );
}
