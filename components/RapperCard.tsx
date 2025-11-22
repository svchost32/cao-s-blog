import React, { useState } from 'react';
import { PixelCard } from './PixelCard';
import { CAT_NAME } from '../constants';
import { motion } from 'framer-motion';
import { Heart, Music, Zap } from 'lucide-react';

export const RapperCard: React.FC = () => {
  const [interactions, setInteractions] = useState(0);
  const [message, setMessage] = useState("Zzz...");

  const handlePoke = () => {
    setInteractions(prev => prev + 1);
    const phrases = [
      "Meow!", 
      "Yo!", 
      "Food?", 
      "*Scratches sofa*", 
      "Purr...", 
      "Drop the beat!",
      "Hiss (jk)"
    ];
    setMessage(phrases[Math.floor(Math.random() * phrases.length)]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-full flex flex-col"
    >
      <PixelCard title="COMPANION DATA" color="bg-blue-100">
        <div className="flex flex-col items-center gap-6">
          
          {/* Cat Image Area */}
          <div className="relative group cursor-pointer" onClick={handlePoke}>
             <motion.div 
               animate={interactions > 0 ? { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] } : {}}
               key={interactions} // Trigger animation on key change
               className="w-48 h-48 border-4 border-black bg-white p-1 shadow-pixel relative overflow-hidden"
             >
                {/* REPLACE_ME: Put Rapper's actual photo here */}
                <img 
                  src="../public/rapper.jpg" 
                  alt="Rapper The Cat" 
                  className="w-full h-full object-cover pixelated grayscale-[20%] group-hover:grayscale-0 transition-all"
                />
                
                {/* Dialogue Bubble */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={message + interactions}
                  className="absolute -top-4 -right-8 bg-white border-2 border-black px-3 py-1 text-xs font-bold shadow-pixel-sm z-10"
                >
                  {message}
                </motion.div>
             </motion.div>
          </div>

          <div className="w-full space-y-4 text-center">
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-tighter mb-1">{CAT_NAME}</h1>
              <span className="bg-black text-white px-2 py-0.5 text-[10px] uppercase">Level 99 Blue British Shorthair</span>
            </div>

            <div className="grid grid-cols-3 gap-2 w-full max-w-xs mx-auto">
              <div className="bg-white border-2 border-black p-2 flex flex-col items-center shadow-sm">
                 <Heart size={16} className="text-red-500 mb-1"/>
                 <span className="text-[9px] font-bold">CUTE</span>
                 <div className="w-full h-1 bg-gray-200 mt-1"><div className="w-full h-full bg-red-500"></div></div>
              </div>
              <div className="bg-white border-2 border-black p-2 flex flex-col items-center shadow-sm">
                 <Zap size={16} className="text-yellow-500 mb-1"/>
                 <span className="text-[9px] font-bold">SPEED</span>
                 <div className="w-full h-1 bg-gray-200 mt-1"><div className="w-[20%] h-full bg-yellow-500"></div></div>
              </div>
              <div className="bg-white border-2 border-black p-2 flex flex-col items-center shadow-sm">
                 <Music size={16} className="text-blue-500 mb-1"/>
                 <span className="text-[9px] font-bold">VOCAL</span>
                 <div className="w-full h-1 bg-gray-200 mt-1"><div className="w-[80%] h-full bg-blue-500"></div></div>
              </div>
            </div>

            <p className="text-xs md:text-sm font-pixel-zh text-gray-700 bg-white/50 p-3 border-2 border-black border-dashed">
              "Rapper is not just a cat; he is a lifestyle. He enjoys sleeping on accordion cases, judging parallel parking, and chasing laser pointers like they owe him money."
            </p>

            <button 
              onClick={handlePoke}
              className="bg-char-orange text-white px-8 py-3 border-2 border-black shadow-pixel active:translate-y-1 active:shadow-none transition-all font-bold uppercase tracking-widest hover:bg-orange-500"
            >
              POKE
            </button>
          </div>
        </div>
      </PixelCard>
    </motion.div>
  );
};