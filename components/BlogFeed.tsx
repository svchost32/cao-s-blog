
import React from 'react';
import { PixelCard } from './PixelCard';
import { MOCK_POSTS } from '../constants';
import { Heart, Tag } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const postVariants: Variants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

export const BlogFeed: React.FC = () => {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={listVariants}
      className="space-y-8 pb-8"
    >
      <motion.div variants={postVariants} className="text-center mb-8">
         <h2 className="text-xl md:text-2xl font-pixel mb-2 text-black bg-[#ffde00] inline-block px-6 py-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-1">
           Adventure Log
         </h2>
         <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-3 font-bold">
           Press start to read
         </p>
      </motion.div>

      {MOCK_POSTS.map((post, index) => (
        <motion.div key={post.id} variants={postVariants}>
          <PixelCard 
            color={index % 2 === 0 ? 'bg-white' : 'bg-[#fff9e6]'}
            className="hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex justify-between items-start mb-4 border-b-2 border-black border-dashed pb-4">
              <div>
                <h3 className="text-sm md:text-lg font-bold uppercase leading-tight mb-1 text-[#2d2d2d]">{post.title}</h3>
                <span className="text-[10px] bg-black text-white px-2 py-0.5 font-mono">{post.date}</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-[#F08030]">
                 <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                   <Heart size={20} fill="currentColor" className="drop-shadow-sm"/>
                 </motion.div>
                 <span className="text-[10px] font-bold">{post.likes}</span>
              </div>
            </div>
            
            <p className="text-xs md:text-sm leading-relaxed mb-4 font-medium text-gray-700">
              {post.content}
            </p>

            <div className="flex gap-2 mt-4">
              {post.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 text-[9px] uppercase font-bold bg-gray-100 px-2 py-1 border border-black hover:bg-[#F8D030] hover:text-black cursor-pointer transition-colors shadow-sm">
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          </PixelCard>
        </motion.div>
      ))}
    </motion.div>
  );
};
