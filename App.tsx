
import React, { useState } from 'react';
import { ViewState } from './types';
import { Profile } from './components/Profile';
import { BlogFeed } from './components/BlogFeed';
import { RapperCard } from './components/RapperCard';
import { User, BookOpen, Camera, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NavButton = ({ 
  active, 
  onClick, 
  icon: Icon, 
  label,
  color
}: { active: boolean; onClick: () => void; icon: any; label: string, color?: string }) => (
  <button
    onClick={onClick}
    className={`
      flex-1 flex flex-col items-center justify-center p-3
      border-r-4 border-black last:border-r-0
      transition-all duration-200 relative overflow-hidden group
      ${active ? 'bg-[#ffde00] translate-y-1 shadow-none' : 'bg-[#e0e0e0] hover:bg-white shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)]'}
    `}
  >
    <div className={`relative z-10 flex flex-col items-center ${active ? 'translate-y-1' : ''}`}>
      <Icon size={24} className={active ? 'text-black' : 'text-gray-500 group-hover:text-black'} strokeWidth={active ? 3 : 2} />
      <span className={`text-[9px] mt-1 uppercase font-bold tracking-tighter ${active ? 'text-black' : 'text-gray-500 group-hover:text-black'}`}>
        {label}
      </span>
    </div>
  </button>
);

const PixelCatIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="hover:scale-110 transition-transform cursor-pointer">
    <path d="M2 16H4V20H6V22H18V20H20V16H22V8H20V4H18V2H16V4H14V6H10V4H8V2H6V4H4V8H2V16Z" fill="#705898"/> {/* Body Base */}
    <path d="M6 2V4H8V6H10V4H8V2H6Z" fill="#705898"/> {/* Left Ear */}
    <path d="M16 2V4H18V6H14V4H16V2Z" fill="#705898"/> {/* Right Ear */}
    <path d="M6 8H10V10H6V8ZM14 8H18V10H14V8Z" fill="#2d2d2d"/> {/* Eyes */}
    <path d="M11 12H13V14H11V12Z" fill="#FF9999"/> {/* Nose */}
  </svg>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.PROFILE);

  return (
    <div className="h-screen w-screen bg-[#705898] font-pixel text-gray-900 flex items-center justify-center p-2 md:p-6 overflow-hidden relative">
      
      {/* Background Animated Elements (Simulating floating particles/Game elements) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
         <div className="absolute top-10 left-10 w-16 h-16 border-4 border-white rounded-full animate-bounce"></div>
         <div className="absolute bottom-20 right-10 w-24 h-24 bg-black rotate-45 animate-[spin_10s_linear_infinite]"></div>
         <div className="absolute top-1/2 left-1/4 text-9xl text-white font-black opacity-20 select-none">LEVEL UP</div>
      </div>

      {/* Main Console Container */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="w-full max-w-3xl h-[95vh] md:h-[90vh] max-h-[900px] bg-[#F08030] p-3 md:p-5 rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,0.5)] border-4 border-black relative flex flex-col"
      >
        
        {/* Top Device Edge */}
        <div className="h-6 flex items-center justify-between px-4 mb-2 opacity-60">
           <div className="text-[10px] font-bold text-black/70">NINTENDO-ISH OS v2.0</div>
           <div className="flex gap-2">
             <div className="w-2 h-2 rounded-full bg-black"></div>
             <div className="w-2 h-2 rounded-full bg-black"></div>
           </div>
        </div>

        {/* Screen Bezel */}
        <div className="flex-1 bg-[#2d2d2d] p-3 md:p-6 rounded-xl border-b-8 border-r-8 border-black shadow-inner relative overflow-hidden flex flex-col">
          
          {/* Screen Content Area (The 'lit' part) */}
          <div className="bg-[#f0f4f8] flex-1 flex flex-col rounded border-4 border-black shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] relative overflow-hidden">
            
            {/* Status Bar */}
            <header className="shrink-0 z-30 bg-[#ffde00] border-b-4 border-black p-2 flex justify-between items-center shadow-sm h-12">
               <div className="flex items-center gap-2 px-2">
                  <div className="w-3 h-3 bg-[#3c9c8a] rounded-full animate-pulse border-2 border-black"></div>
                  <span className="text-[10px] md:text-xs font-bold tracking-widest">ONLINE</span>
               </div>
               <div className="text-xs font-bold flex items-center gap-3 px-2">
                 <span className="hidden md:inline text-[10px]">10:42 AM</span>
                 <div className="flex items-end gap-1 h-4">
                    <div className="w-1.5 h-2 bg-black"></div>
                    <div className="w-1.5 h-3 bg-black"></div>
                    <div className="w-1.5 h-4 bg-black"></div>
                 </div>
               </div>
            </header>

            {/* Scrollable Viewport */}
            <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 scroll-smooth relative">
              <AnimatePresence mode="wait">
                {currentView === ViewState.PROFILE && (
                  <Profile key="profile" />
                )}
                {currentView === ViewState.BLOG && (
                   <BlogFeed key="blog" />
                )}
                {currentView === ViewState.CHAT && (
                  <motion.div
                    key="chat"
                    className="h-full"
                   >
                    <RapperCard />
                   </motion.div>
                )}
                {currentView === ViewState.GALLERY && (
                  <motion.div 
                    key="gallery"
                    initial={{ opacity: 0, rotate: -5 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 5 }}
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                     <div className="w-32 h-32 bg-gray-200 border-4 border-black flex items-center justify-center mb-6 animate-[bounce_3s_infinite] shadow-pixel">
                        <Camera size={48} className="text-gray-400"/>
                     </div>
                     <h2 className="text-2xl mb-2 uppercase font-bold bg-black text-white px-4 py-1">Locked</h2>
                     <p className="text-xs text-gray-500 mt-2 max-w-[200px]">
                        Rapper is sleeping on the camera lens. Check back later.
                     </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

          </div>
        </div>

        {/* Bottom Navigation Controls (Chunky Physical Buttons) */}
        <div className="mt-4 md:mt-5 bg-gray-300 border-4 border-black rounded-xl overflow-hidden shadow-[0_5px_0_rgba(0,0,0,0.3)] shrink-0">
          <div className="flex h-16 md:h-20">
            <NavButton 
              active={currentView === ViewState.PROFILE} 
              onClick={() => setCurrentView(ViewState.PROFILE)} 
              icon={User} 
              label="TRAINER" 
            />
            <NavButton 
              active={currentView === ViewState.BLOG} 
              onClick={() => setCurrentView(ViewState.BLOG)} 
              icon={BookOpen} 
              label="DIARY" 
            />
            {/* 'CHAT' constant maps to 'RAPPER' view now */}
            <NavButton 
              active={currentView === ViewState.CHAT} 
              onClick={() => setCurrentView(ViewState.CHAT)} 
              icon={Zap} 
              label="RAPPER" 
            />
             <NavButton 
              active={currentView === ViewState.GALLERY} 
              onClick={() => setCurrentView(ViewState.GALLERY)} 
              icon={Camera} 
              label="CAM" 
            />
          </div>
        </div>
        
        {/* Decor Stickers - Draggable/Animated feel */}
        <motion.div 
          animate={{ rotate: [5, 10, 5] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute -top-5 -right-5 z-50"
        >
           <PixelCatIcon />
        </motion.div>

      </motion.div>
    </div>
  );
};

export default App;