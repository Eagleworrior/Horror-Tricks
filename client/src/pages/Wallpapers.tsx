import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft, Download, ImageIcon, Volume2, VolumeX, PlayCircle, PauseCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState, useRef } from "react";

// Add a hook for ambient sound and story narration
function useHorrorAmbience() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return { isPlaying, toggle };
}

function useStoryTeller() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const synth = window.speechSynthesis;

  const speak = (id: string, text: string) => {
    if (speakingId === id) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose a creepy voice if available
    const voices = synth.getVoices();
    const deepVoice = voices.find(v => v.name.toLowerCase().includes('google uk english male') || v.name.toLowerCase().includes('male'));
    if (deepVoice) utterance.voice = deepVoice;
    
    utterance.pitch = 0.5;
    utterance.rate = 0.8;
    
    utterance.onend = () => setSpeakingId(null);
    synth.speak(utterance);
    setSpeakingId(id);
  };

  return { speakingId, speak };
}

import mansionImg from "@assets/generated_images/haunted_victorian_mansion_at_night.png";
import forestImg from "@assets/generated_images/shadowy_figure_in_misty_forest.png";
import hospitalImg from "@assets/generated_images/ghostly_figure_in_hospital_hallway.png";
import ritualImg from "@assets/generated_images/cursed_ritual_altar_in_cave.png";
import oceanImg from "@assets/generated_images/serene_ocean_waves_at_sunset.png";
import cyberpunkImg from "@assets/generated_images/cyberpunk_city_skyline_at_night.png";
import mountainImg from "@assets/generated_images/majestic_snow-capped_mountain_range.png";
import abstractImg from "@assets/generated_images/abstract_flowing_liquid_gold_loops.png";
import demonImg from "@assets/generated_images/demon_in_basement_shadows.png";
import dollImg from "@assets/generated_images/cursed_porcelain_doll_in_attic.png";
import bridgeImg from "@assets/generated_images/ethereal_woman_in_white_on_bridge.png";
import beastImg from "@assets/generated_images/lovecraftian_beast_from_ocean_depths.png";
import ghostImg from "@assets/generated_images/animated_spooky_ghost_in_a_dark_attic.png";
import fruitImg from "@assets/generated_images/live_nature_fruit_splash_wallpaper.png";
import mirrorImg from "@assets/generated_images/haunted_mirror_with_ghostly_face.png";
import scarecrowImg from "@assets/generated_images/cursed_scarecrow_in_cornfield.png";
import entityImg from "@assets/generated_images/shadowy_entity_in_urban_alleyway.png";
import possessedImg from "@assets/generated_images/possessed_girl_in_bedroom_corner.png";
import enchantedImg from "@assets/generated_images/enchanted_misty_forest_wallpaper.png";
import bioluminescentImg from "@assets/generated_images/animated_bioluminescent_forest_night.png";
import firImg from "@assets/generated_images/dense_dark_fir_forest_wallpaper.png";
import willowImg from "@assets/generated_images/animated_swinging_weeping_willow_at_night.png";
import palmImg from "@assets/generated_images/live_swinging_tropical_palm_beach.png";
import breathingImg from "@assets/generated_images/animated_breathing_demonic_entity_in_dark_fog.png";
import flickeringImg from "@assets/generated_images/live_flickering_haunted_hospital_hallway_ghost.png";
import swayingImg from "@assets/generated_images/animated_swaying_cursed_scarecrow_at_midnight.png";
import twitchingImg from "@assets/generated_images/live_twitching_possessed_porcelain_doll_attic.png";
import busImg from "@assets/generated_images/animated_horror_bus_with_ghostly_children_inside.png";
import statueImg from "@assets/generated_images/animated_weeping_statue_in_cathedral_ruins.png";
import shadowedNurseryImg from "@assets/generated_images/live_shadowed_figure_in_child_nursery.png";
import eldritchEyeImg from "@assets/generated_images/animated_eldritch_eye_in_the_sky_fog.png";
import basementHandsImg from "@assets/generated_images/live_pale_hands_reaching_from_basement_grate.png";
import frozenFaceImg from "@assets/generated_images/animated_distorted_reflection_in_frozen_lake.png";
import tortureCagesImg from "@assets/generated_images/live_hanging_cages_in_torture_chamber.png";
import glitchyTvImg from "@assets/generated_images/animated_glitchy_tv_in_abandoned_living_room.png";
import operatingRoomImg from "@assets/generated_images/live_skinless_entity_in_operating_room.png";
import burningEffigyImg from "@assets/generated_images/animated_burning_effigy_in_midnight_woods.png";
import sunkenShipImg from "@assets/generated_images/live_sunken_ghost_ship_in_deep_ocean.png";

const wallpapers = [
  { 
    id: "statue", 
    title: "The Weeping Gothic", 
    src: statueImg, 
    description: "A marble statue weeping black tears in cathedral ruins.",
    history: "Legend says the statue cries for the souls lost during the Great Plague. Those who touch the tears are said to be marked for the next harvest.",
    isLive: true
  },
  { 
    id: "nursery", 
    title: "Nursery Shadow", 
    src: shadowedNurseryImg, 
    description: "A dark figure watching over a moonlit nursery.",
    history: "The 'Night Nanny' only appears in houses with empty cradles. She is not there to protect, but to fill the void with something much darker.",
    isLive: true
  },
  { 
    id: "eldritch-eye", 
    title: "The Sky's Pupil", 
    src: eldritchEyeImg, 
    description: "A massive eldritch eye opening in the storm clouds.",
    history: "When the sky blinks, the world forgets. Ancient texts warn that if the eye ever fully opens, our reality will be blinked out of existence.",
    isLive: true
  },
  { 
    id: "basement-hands", 
    title: "The Floor Grate", 
    src: basementHandsImg, 
    description: "Pale hands reaching from beneath a basement floor.",
    history: "Industrial basements in the Rust Belt often have these grates. Workers reported hearing scratching and seeing fingers reaching for their ankles.",
    isLive: true
  },
  { 
    id: "frozen-face", 
    title: "Sub-Zero Scream", 
    src: frozenFaceImg, 
    description: "A screaming face trapped beneath the ice of a lake.",
    history: "Lake Ominous never fully thaws. They say the faces belong to those who tried to walk across the thin ice and were pulled down by what lives below.",
    isLive: true
  },
  { 
    id: "torture-cages", 
    title: "Iron Purgatory", 
    src: tortureCagesImg, 
    description: "Iron cages swaying in a dark stone chamber.",
    history: "These cages were once used to house 'The Unspeakable'. Now empty, they still sway with the weight of the invisible souls still trapped inside.",
    isLive: true
  },
  { 
    id: "glitch-tv", 
    title: "Channel Zero", 
    src: glitchyTvImg, 
    description: "A flickering CRT television in an abandoned room.",
    history: "There is a hidden frequency between channels. If you find it, you don't watch the TV—the TV watches you.",
    isLive: true
  },
  { 
    id: "operating-room", 
    title: "Surgical Error", 
    src: operatingRoomImg, 
    description: "A skinless entity sitting in a blood-stained OR.",
    history: "Dr. Aristhor's experiments weren't meant to save lives, but to see how much of a soul could remain without a body. The answer sits on that table.",
    isLive: true
  },
  { 
    id: "burning-effigy", 
    title: "The Wicker Flame", 
    src: burningEffigyImg, 
    description: "A massive effigy burning in the midnight woods.",
    history: "Every seven years, the village of Oakhaven lights the Wicker Man. They say the smoke carries their sins away, but the screams say otherwise.",
    isLive: true
  },
  { 
    id: "sunken-ship", 
    title: "The Abyssal Ghost", 
    src: sunkenShipImg, 
    description: "A skeletal ship resting on the deep ocean floor.",
    history: "The 'SS Marauder' didn't sink due to a storm. It was dragged down. Now it serves as a palace for the Abyssal Queen's drowned court.",
    isLive: true
  },
  { 
    id: "bus", 
    title: "The Midnight Route", 
    src: busImg, 
    description: "A rusted school bus filled with ghostly children.",
    history: "This bus was lost in the Great Fog of 1984. Every night at exactly 3:33 AM, it reappears on the mountain pass, carrying passengers who never aged a day.",
    isLive: true
  },
  { 
    id: "breathing", 
    title: "Abyssal Breath", 
    src: breathingImg, 
    description: "A breathing demonic entity in dark crimson fog.",
    history: "In the depths of the void, this entity waits, its rhythmic breathing a warning to all who dare to look too long into the dark.",
    isLive: true
  },
  { 
    id: "flickering", 
    title: "Transient Spirit", 
    src: flickeringImg, 
    description: "A flickering ghost in a haunted hospital hallway.",
    history: "Saint Jude's halls are never truly empty. The spirit of Nurse Eleanor still walks her rounds, her presence manifesting only when the lights fail.",
    isLive: true
  },
  { 
    id: "swaying", 
    title: "Storm Sentinel", 
    src: swayingImg, 
    description: "A cursed scarecrow swaying in a midnight storm.",
    history: "The Blackwood fields have a guardian that moves only when the thunder rolls. They say its burlap skin was stitched from the dreams of the terrified.",
    isLive: true
  },
  { 
    id: "twitching", 
    title: "Attic Malice", 
    src: twitchingImg, 
    description: "A twitching porcelain doll in a dusty attic.",
    history: "Found in a sealed room, this doll's eyes are said to follow you even through digital screens. It has never been seen in the same position twice.",
    isLive: true
  },
  { 
    id: "willow", 
    title: "The Weeping Sway", 
    src: willowImg, 
    description: "A massive willow tree swinging gently in the night breeze.",
    history: "Legend has it that this willow tree marks the site of a forgotten grave, its branches swaying to a mournful lullaby that only the wind can hear.",
    isLive: true
  },
  { 
    id: "palm", 
    title: "Tropical Breeze", 
    src: palmImg, 
    description: "Graceful palm trees swinging on a sun-drenched beach.",
    history: "A peaceful sanctuary where the rhythm of the ocean and the swaying palms create a timeless dance of nature's beauty.",
    isLive: true
  },
  { 
    id: "enchanted", 
    title: "Enchanted Mists", 
    src: enchantedImg, 
    description: "An ethereal forest filled with glowing ancient trees.",
    history: "Legend tells of a forest that only appears once every century, where time stands still and the trees whisper secrets of the old world.",
    isLive: true
  },
  { 
    id: "bioluminescent", 
    title: "Bioluminescent Night", 
    src: bioluminescentImg, 
    description: "A glowing forest at night with neon plants and fireflies.",
    history: "Deep in the forgotten valley, the flora has evolved to emit its own light, creating a surreal landscape that guides those brave enough to enter.",
    isLive: true
  },
  { 
    id: "fir", 
    title: "Fir Shadows", 
    src: firImg, 
    description: "A dense dark fir forest under a heavy gray sky.",
    history: "The Silent Firs are known for their absolute quiet; not a single bird sings, and travelers often feel they are being watched by the woods themselves.",
    isLive: true
  },
  { 
    id: "mirror", 
    title: "Fractured Reflection", 
    src: mirrorImg, 
    description: "A distorted ghostly face in a cracked antique mirror.",
    history: "Legend says this mirror belonged to a narcissistic noble who was cursed to see his soul's decay every time he looked at his reflection.",
    isLive: true
  },
  { 
    id: "scarecrow", 
    title: "Cornfield Sentinel", 
    src: scarecrowImg, 
    description: "A menacing scarecrow with glowing red eyes.",
    history: "Farmers refuse to enter the North Field after sunset. They say the scarecrow isn't stuffed with straw, but with the remains of those who trespassed.",
    isLive: true
  },
  { 
    id: "entity", 
    title: "Alleyway Stalker", 
    src: entityImg, 
    description: "A shadowy entity with unnaturally long limbs.",
    history: "Urban legends in the city speak of the 'Thin Man' who only appears in rain-slicked alleys, waiting for those who walk alone at night.",
    isLive: true
  },
  { 
    id: "possessed", 
    title: "The Corner Child", 
    src: possessedImg, 
    description: "A young girl standing at an impossible angle.",
    history: "This image was captured by a security camera in a foster home that was later burned to the ground. No record of the girl exists in any file.",
    isLive: true
  },
  { 
    id: "ghost", 
    title: "The Attic Geist", 
    src: ghostImg, 
    description: "An animated translucent spirit in a dark attic.",
    history: "Sightings of a child-like spirit in the East Wing have been documented since 1892. It is said the ghost is perpetually searching for a lost locket.",
    isLive: true
  },
  { 
    id: "fruit", 
    title: "Citrus Splash", 
    src: fruitImg, 
    description: "Vibrant live wallpaper of tropical fruits in water.",
    history: "Inspired by the lush orchards of the coast, where the harvest is said to be blessed by the morning dew.",
    isLive: true
  },
  { 
    id: "mansion", 
    title: "Haunted Mansion", 
    src: mansionImg, 
    description: "A crumbling Victorian estate at midnight.",
    history: "The Blackwood Manor was abandoned in 1922 after the entire family vanished during a dinner party. Locals claim the clocks still chime at the exact moment of their disappearance.",
    isLive: true
  },
  { 
    id: "forest", 
    title: "Shadow Woods", 
    src: forestImg, 
    description: "A misty pine forest with an unsettling presence.",
    history: "Ancient folklore speaks of the 'Whispering Pines' where the trees themselves are said to trap the souls of lost travelers, using their voices to lure others deeper into the dark.",
    isLive: true
  },
  { 
    id: "hospital", 
    title: "Liminal Hallway", 
    src: hospitalImg, 
    description: "The flickering silence of a deserted ward.",
    history: "Saint Jude's Sanatorium was closed forcibly in 1974 following reports of experiments that defied the laws of nature. The lights in the east wing have never been truly turned off.",
    isLive: true
  },
  { 
    id: "ritual", 
    title: "Cursed Altar", 
    src: ritualImg, 
    description: "Ancient stone and glowing runes of the occult.",
    history: "Discovered beneath a remote village, this altar predates recorded history. The runes hum with a frequency that causes intense nausea in any living thing that approaches.",
    isLive: true
  },
  { 
    id: "ocean", 
    title: "Serene Waves", 
    src: oceanImg, 
    description: "Calm turquoise waters under a golden sunset.",
    history: "The 'Golden Coast' is beautiful but deadly. Legends say the calm waters hide a massive graveyard of ships that were lured to their doom by phantom lights.",
    isLive: true
  },
  { 
    id: "cyberpunk", 
    title: "Neon Skyline", 
    src: cyberpunkImg, 
    description: "A futuristic city glowing in electric hues.",
    history: "Neo-Kyoto, year 2099. Beneath the neon glow lies the 'Glow-District', a place where digital ghosts reside in the city's abandoned servers, occasionally manifesting in the real world.",
    isLive: true
  },
  { 
    id: "mountain", 
    title: "Alpine Lake", 
    src: mountainImg, 
    description: "Majestic snow peaks reflected in clear waters.",
    history: "The 'Mirror Peak' is said to show you not your reflection, but your greatest fear. Climbers have often been found frozen in place, staring into the depths of the lake.",
    isLive: true
  },
  { 
    id: "abstract", 
    title: "Liquid Gold", 
    src: abstractImg, 
    description: "Flowing 3D loops of wealth and luxury.",
    history: "Known as 'Midas' Tears', this substance was once thought to be a blessing but proved to be a curse, turning everything it touched into cold, lifeless metal.",
    isLive: true
  },
  { 
    id: "demon", 
    title: "The Lurker", 
    src: demonImg, 
    description: "A demonic presence in the basement shadows.",
    history: "The 'Basement Dweller' has been reported in over 50 different houses across the tri-state area. It only appears in the corner of your eye, retreating when looked at directly.",
    isLive: true
  },
  { 
    id: "doll", 
    title: "Cracked Porcelain", 
    src: dollImg, 
    description: "A cursed doll with a haunting gaze.",
    history: "This doll was found in the ruins of an orphanage. It's said that if you hear a child's laughter while holding it, you should never let go, or it will follow you home.",
    isLive: true
  },
  { 
    id: "bridge", 
    title: "The White Lady", 
    src: bridgeImg, 
    description: "A ghostly figure on a misty bridge.",
    history: "The legend of the 'Lady of the Lake' tells of a woman who waits on this bridge for a lover who never returned from the war. She offers a cold embrace to anyone who crosses after midnight.",
    isLive: true
  },
  { 
    id: "beast", 
    title: "Abyssal Terror", 
    src: beastImg, 
    description: "A Lovecraftian monster from the deep.",
    history: "Ancient sailors called it 'The Maw'. It's said to be older than the mountains, sleeping in the deepest trench of the ocean, waiting for the stars to align.",
    isLive: true
  }
];

export default function Wallpapers() {
  const { isPlaying, toggle } = useHorrorAmbience();
  const { speakingId, speak } = useStoryTeller();

  useEffect(() => {
    const handleVisibilityChange = () => {
      const blanker = document.getElementById('blanker');
      if (document.visibilityState === 'hidden' && blanker) {
        blanker.style.visibility = 'visible';
      } else if (blanker) {
        blanker.style.visibility = 'hidden';
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#050000] text-red-100 font-mono selection:bg-red-950/50 selection:text-red-200 select-none touch-none">
      <style dangerouslySetInnerHTML={{ __html: `
        @media (pointer: coarse) {
          * { -webkit-touch-callout: none !important; }
        }
        @media print {
          body { display: none !important; }
        }
        .screenshot-blocker {
          position: fixed;
          inset: 0;
          background: black;
          z-index: 9999;
          visibility: hidden;
        }
        @media (max-width: 1024px) {
          /* Attempt to block screen recording/shots on some mobile browsers */
          body { -webkit-user-select: none; }
        }
      `}} />
      <div className="screenshot-blocker" id="blanker" />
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
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={toggle}
          className="text-red-900 hover:text-red-500 gap-2 uppercase font-mono text-[10px] tracking-widest h-8"
        >
          {isPlaying ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
          <span className="hidden sm:inline">{isPlaying ? "Mute Ambience" : "Play Ambience"}</span>
        </Button>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          {wallpapers.map((wp, idx) => (
            <motion.div
              key={wp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-black/40 border-red-950/30 overflow-hidden group hover:border-red-900/50 transition-colors">
                <CardContent className="p-0 relative aspect-video overflow-hidden">
                  <motion.img
                    src={wp.src}
                    alt={wp.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                    animate={wp.isLive ? {
                      rotate: [0, 1, 0, -1, 0],
                      scale: [1, 1.02, 1],
                      x: [0, 5, 0, -5, 0]
                    } : {}}
                    transition={wp.isLive ? {
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    } : { duration: 0 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 right-4 z-10">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-red-500 hover:bg-red-950/50 rounded-full"
                      onClick={() => speak(wp.id, `${wp.title}. ${wp.history}`)}
                    >
                      {speakingId === wp.id ? (
                        <PauseCircle className="w-6 h-6 animate-pulse" />
                      ) : (
                        <PlayCircle className="w-6 h-6" />
                      )}
                    </Button>
                  </div>
                  <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-black uppercase tracking-wider text-red-500">{wp.title}</h3>
                      <p className="text-[9px] md:text-[10px] text-red-100/60 max-w-full sm:max-w-[250px] md:max-w-[300px] leading-relaxed italic border-l border-red-900/30 pl-3 mb-2">
                        {wp.history}
                      </p>
                      <p className="text-[9px] md:text-[10px] text-red-900/80 max-w-full sm:max-w-[200px] leading-relaxed">{wp.description}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-950/50 text-red-900 hover:bg-red-950/30 h-8 w-full sm:w-auto"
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
