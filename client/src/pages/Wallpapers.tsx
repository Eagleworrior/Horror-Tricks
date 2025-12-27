import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft, Download, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import mansionImg from "@assets/generated_images/haunted_victorian_mansion_at_night.png";
import forestImg from "@assets/generated_images/shadowy_figure_in_misty_forest.png";
import hospitalImg from "@assets/generated_images/ghostly_figure_in_hospital_hallway.png";
import ritualImg from "@assets/generated_images/cursed_ritual_altar_in_cave.png";
import oceanImg from "@assets/generated_images/serene_ocean_waves_at_sunset.png";
import cyberpunkImg from "@assets/generated_images/cyberpunk_city_skyline_at_night.png";
import mountainImg from "@assets/generated_images/majestic_snow-capped_mountain_range.png";
import abstractImg from "@assets/generated_images/abstract_flowing_liquid_gold_loops.png";

const wallpapers = [
  { id: "mansion", title: "Haunted Mansion", src: mansionImg, description: "A crumbling Victorian estate at midnight." },
  { id: "forest", title: "Shadow Woods", src: forestImg, description: "A misty pine forest with an unsettling presence." },
  { id: "hospital", title: "Liminal Hallway", src: hospitalImg, description: "The flickering silence of a deserted ward." },
  { id: "ritual", title: "Cursed Altar", src: ritualImg, description: "Ancient stone and glowing runes of the occult." },
  { id: "ocean", title: "Serene Waves", src: oceanImg, description: "Calm turquoise waters under a golden sunset." },
  { id: "cyberpunk", title: "Neon Skyline", src: cyberpunkImg, description: "A futuristic city glowing in electric hues." },
  { id: "mountain", title: "Alpine Lake", src: mountainImg, description: "Majestic snow peaks reflected in clear waters." },
  { id: "abstract", title: "Liquid Gold", src: abstractImg, description: "Flowing 3D loops of wealth and luxury." },
];

export default function Wallpapers() {
  return (
    <div className="min-h-screen bg-[#050000] text-red-100 font-mono selection:bg-red-950/50 selection:text-red-200">
      {/* HUD Header */}
      <header className="p-6 border-b border-red-950/30 flex justify-between items-center bg-black/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-red-900 hover:text-red-500 gap-2 uppercase font-mono text-[10px] tracking-widest p-0 px-2 h-8">
              <ChevronLeft className="w-3 h-3" /> Exit Gallery
            </Button>
          </Link>
          <div className="h-4 w-[1px] bg-red-950/20" />
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-red-900" />
            <h1 className="text-xs uppercase tracking-[0.3em] font-black text-red-900">Wallpaper Manifest</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {wallpapers.map((wp, idx) => (
            <motion.div
              key={wp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-black/40 border-red-950/30 overflow-hidden group hover:border-red-900/50 transition-colors">
                <CardContent className="p-0 relative aspect-video">
                  <img
                    src={wp.src}
                    alt={wp.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
                    <div className="space-y-1">
                      <h3 className="text-sm font-black uppercase tracking-wider text-red-500">{wp.title}</h3>
                      <p className="text-[10px] text-red-900/80 max-w-[200px] leading-relaxed">{wp.description}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-950/50 text-red-900 hover:bg-red-950/30 h-8"
                      asChild
                    >
                      <a href={wp.src} download={`horror-wallpaper-${wp.id}.png`}>
                        <Download className="w-3 h-3 mr-2" />
                        <span className="text-[10px] uppercase font-black tracking-widest">Download</span>
                      </a>
                    </Button>
                  </div>
                  {/* CRT Overlay Effect */}
                  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] opacity-20" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-12 text-center">
        <p className="text-[8px] uppercase tracking-[0.5em] text-red-950 font-black">
          Property of the echo forest &copy; 2025
        </p>
      </footer>
    </div>
  );
}
