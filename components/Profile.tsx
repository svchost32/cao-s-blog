import React, { useState } from 'react';
import { PixelCard } from './PixelCard';
import { Music, Trophy, Star, Zap, Flame, Ghost, Wind, X } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { POKEMON_THEMES, OWNER_NAME, CAT_NAME } from '../constants';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    x: 0,
    filter: "grayscale(0%)",
    transition: {
      staggerChildren: 0.1
    }
  },
  active: {
    opacity: 0.2,
    scale: 0.8,
    rotate: -5,
    x: -50,
    filter: "grayscale(100%)",
    transition: {
      duration: 0.5
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120 }
  },
  active: {
    y: 0,
    opacity: 1
  }
};

// Pokemon Slot Component
const PokemonSlot = ({ 
  name, 
  theme, 
  Icon, 
  level,
  onClick 
}: { 
  name: string; 
  theme: any; 
  Icon: any; 
  level: number;
  onClick: () => void;
}) => (
  <motion.div 
    variants={itemVariants}
    whileHover={{ scale: 1.05, rotate: 2 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`
      relative overflow-hidden
      ${theme.bg} ${theme.text}
      border-b-4 border-r-4 border-black border-t-2 border-l-2
      p-2 md:p-3 flex flex-col items-center justify-center gap-1
      cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      transition-all
    `}
  >
    <div className="absolute top-1 left-1 text-[8px] bg-black/20 px-1 rounded text-white font-mono">
      Lv.{level}
    </div>
    
    <div className={`p-2 rounded-full bg-white/30 backdrop-blur-sm border-2 ${theme.border}`}>
       {/* Show Sprite if available (using Icon as fallback if sprite fails, but here we use sprite for the slot) */}
       {/* Actually, let's keep the icon for the slot and use Sprite for the full screen animation to keep it clean */}
       <Icon size={20} className={theme.iconColor} />
    </div>
    
    <div className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest mt-1 text-shadow-sm">
      {name}
    </div>

    <div className="w-full h-1.5 bg-black/40 border border-black/50 mt-1 rounded-full overflow-hidden">
      <div className="h-full bg-[#4ade80] w-[80%] animate-[pulse_2s_infinite]"></div>
    </div>
  </motion.div>
);

// Battle Overlay Component
const BattleOverlay = ({ activePokemon, onClose }: { activePokemon: any, onClose: () => void }) => {
  if (!activePokemon) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none">
       {/* Top Bar */}
       <motion.div 
         initial={{ height: 0 }} 
         animate={{ height: "40%" }} 
         exit={{ height: 0 }}
         transition={{ duration: 0.5, ease: "easeInOut" }}
         className="absolute top-0 left-0 w-full bg-black z-40 border-b-4 border-white"
       />
       
       {/* Bottom Bar */}
       <motion.div 
         initial={{ height: 0 }} 
         animate={{ height: "40%" }} 
         exit={{ height: 0 }}
         transition={{ duration: 0.5, ease: "easeInOut" }}
         className="absolute bottom-0 left-0 w-full bg-black z-40 border-t-4 border-white"
       />

       {/* Pokemon Sprite Animation */}
       <motion.div
         initial={{ scale: 0, rotate: 180, opacity: 0 }}
         animate={{ scale: 1, rotate: 0, opacity: 1 }}
         exit={{ scale: 0, opacity: 0 }}
         transition={{ delay: 0.4, type: "spring", bounce: 0.5 }}
         className="relative z-50 w-64 h-64 flex items-center justify-center"
       >
          {/* Flash Effect Background */}
          <motion.div 
             animate={{ opacity: [0, 1, 0], scale: [1, 2, 1] }}
             transition={{ duration: 0.5, delay: 0.4 }}
             className="absolute inset-0 bg-white rounded-full blur-xl"
          />
          
          <img 
            src={activePokemon.theme.sprite} 
            alt={activePokemon.name} 
            className="w-full h-full object-contain pixelated drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
          />
          
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.8 }}
             className="absolute -bottom-10 bg-white border-4 border-black px-4 py-2 font-pixel text-xl uppercase"
          >
            {activePokemon.name} used SWAG!
          </motion.div>
       </motion.div>

       {/* Click anywhere to close (needs pointer-events-auto on a transparent layer) */}
       <div className="absolute inset-0 z-50 pointer-events-auto cursor-pointer" onClick={onClose}></div>
    </div>
  );
};

export const Profile: React.FC = () => {
  const [activePokemon, setActivePokemon] = useState<{name: string, theme: any} | null>(null);

  const handlePokemonClick = (name: string, theme: any) => {
    setActivePokemon({ name, theme });
    // Auto close after 3.5 seconds
    setTimeout(() => {
      setActivePokemon(null);
    }, 3500);
  };

  return (
    <>
      <AnimatePresence>
        {activePokemon && (
          <BattleOverlay activePokemon={activePokemon} onClose={() => setActivePokemon(null)} />
        )}
      </AnimatePresence>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate={activePokemon ? "active" : "visible"}
        style={{
           transformOrigin: "center left",
        }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-8 pb-8"
      >
        {/* Header Card - ID CARD Style */}
        <motion.div variants={itemVariants}>
          <PixelCard color="bg-[#fcfc9c]">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              
              {/* Avatar Frame */}
              <div className="relative group shrink-0">
                 <div className="w-32 h-32 md:w-40 md:h-40 border-4 border-black bg-white p-1 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    {/* REPLACE_ME: Change 'src' below to your local image path or URL */}
                    <img 
                      src="../public/me.jpg" 
                      alt="Avatar" 
                      className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-500" 
                    />
                 </div>
                 {/* Decorative Badge */}
                 <div className="absolute -bottom-4 -right-2 bg-yellow-400 text-black px-2 py-1 border-2 border-black text-[10px] font-bold shadow-pixel-sm rotate-[-5deg] animate-pulse">
                    MASTER
                 </div>
              </div>
              
              <div className="flex-1 text-center md:text-left space-y-3 w-full">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold text-black uppercase tracking-tighter drop-shadow-md font-pixel-zh">
                    {OWNER_NAME}
                  </h1>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                    <span className="bg-black text-white text-[10px] px-2 py-1 uppercase tracking-widest hover:bg-char-orange transition-colors">
                      👑 手风琴公主
                    </span>
                    <span className="bg-black text-white text-[9px] px-2 py-1 uppercase tracking-widest hover:bg-dragon-teal transition-colors">
                      Honda Cub Rider
                    </span>
                  </div>
                </div>
                
                <p className="text-xs leading-5 max-w-md mx-auto md:mx-0 text-gray-700 font-pixel-zh">
                  "Playing accordion beats & riding sunny streets." <br/>
                  Living in an 8-bit world with {CAT_NAME}.
                </p>
              </div>
            </div>
          </PixelCard>
        </motion.div>

        {/* Pokemon Party Section - Avant Garde Grid */}
        <motion.div variants={itemVariants} className="bg-white/50 p-4 border-2 border-black border-dashed rounded-lg relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] uppercase font-bold text-black bg-yellow-400 px-2 py-1 border-2 border-black">
               Active Party
            </div>
            <div className="text-[9px] text-gray-500 animate-pulse">
               &lt; Click to Summon &gt;
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            <PokemonSlot 
              name="Dragonite" 
              theme={POKEMON_THEMES.dragonite} 
              Icon={Wind} 
              level={55}
              onClick={() => handlePokemonClick("Dragonite", POKEMON_THEMES.dragonite)}
            />
            <PokemonSlot 
              name="Gengar" 
              theme={POKEMON_THEMES.gengar} 
              Icon={Ghost} 
              level={48}
              onClick={() => handlePokemonClick("Gengar", POKEMON_THEMES.gengar)}
            />
            <PokemonSlot 
              name="Charizard" 
              theme={POKEMON_THEMES.charizard} 
              Icon={Flame} 
              level={62}
              onClick={() => handlePokemonClick("Charizard", POKEMON_THEMES.charizard)}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stats / Skills */}
          <motion.div variants={itemVariants}>
            <PixelCard title="SKILLS" color="bg-white">
              <div className="space-y-5 pt-2">
                <div className="space-y-1 group">
                  <div className="flex justify-between text-xs">
                    <span className="flex items-center gap-2"><Music size={14}/> 手风琴 </span>
                    <span className="text-gengar-purple font-bold group-hover:tracking-widest transition-all">MAX</span>
                  </div>
                  <div className="h-5 border-2 border-black bg-gray-200 p-0.5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-30 z-10"></div>
                    <div className="h-full bg-gradient-to-r from-purple-400 to-purple-600 w-full relative">
                       <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-[shimmer_2s_infinite]"></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 group">
                  <div className="flex justify-between text-xs">
                    <span className="flex items-center gap-2"><Zap size={14}/> Moto TECH </span>
                    <span className="text-dragon-teal font-bold">A+</span>
                  </div>
                  <div className="h-5 border-2 border-black bg-gray-200 p-0.5">
                    <div className="h-full bg-yellow-400 w-[90%] stripe-bar relative overflow-hidden">
                      <div className="absolute right-0 top-0 h-full w-2 bg-white/50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </PixelCard>
          </motion.div>

          {/* Inventory */}
          <motion.div variants={itemVariants}>
            <PixelCard title="Inventory" color="bg-white">
               <ul className="space-y-2 text-xs">
                  <li className="flex items-center gap-3 p-2 bg-yellow-50 border-b-2 border-black hover:translate-x-1 transition-transform cursor-help group">
                    <div className="bg-yellow-400 p-1.5 border-2 border-black shadow-sm">
                      <Zap size={14} className="text-black"/>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Honda Cub 110</div>
                      <div className="text-gray-500 text-[9px]">Key Item - Yellow</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3 p-2 bg-purple-50 border-b-2 border-black hover:translate-x-1 transition-transform cursor-help group">
                    <div className="bg-purple-500 p-1.5 border-2 border-black shadow-sm text-white">
                      <Trophy size={14}/>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Accordion</div>
                      <div className="text-gray-500 text-[9px]">Key Item - Legendary</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3 p-2 bg-orange-50 border-b-2 border-black hover:translate-x-1 transition-transform cursor-help group">
                    <div className="bg-orange-400 p-1.5 border-2 border-black shadow-sm text-white">
                      <Star size={14}/>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">{CAT_NAME}</div>
                      <div className="text-gray-500 text-[9px]">Companion - Sassy</div>
                    </div>
                  </li>
               </ul>
            </PixelCard>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};
