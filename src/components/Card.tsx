import React from 'react';
import { motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import { type Flashcard } from '../data';

interface CardProps {
  card: Flashcard;
  isFlipped: boolean;
  onFlip: () => void;
  index: number;
  onSwipe: (direction: 'left' | 'right') => void;
  dragEnabled: boolean;
}

export const Card: React.FC<CardProps> = ({ card, isFlipped, onFlip, index, onSwipe, dragEnabled }) => {
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${card.pokemonId}.png`;

  // Swipe mechanics
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // Visual feedback overlays
  const bgKnow = useTransform(x, [0, 150], [0, 0.4]); // Green overlay
  const bgDontKnow = useTransform(x, [-150, 0], [0.4, 0]); // Red overlay

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipe('right');
    } else if (info.offset.x < -threshold) {
      onSwipe('left');
    }
  };

  return (
    <div className="absolute w-full max-w-sm h-[28rem] [perspective:1000px] cursor-pointer">
      <motion.div
        className="w-full h-full relative [transform-style:preserve-3d] shadow-2xl rounded-3xl"
        initial={false}
        animate={{
          rotateY: isFlipped ? 180 : 0,
          scale: 1 - index * 0.05,
          y: index * 20,
        }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          zIndex: 100 - index,
          x: index === 0 ? x : 0,
          rotate: index === 0 ? rotate : 0,
          opacity: index === 0 ? opacity : 1,
        }}
        drag={dragEnabled ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.8}
        onDragEnd={handleDragEnd}
        onClick={onFlip}
      >
        {/* Front of the Card (Question) */}
        <div className="absolute w-full h-full [backface-visibility:hidden] bg-white rounded-3xl border-4 border-pokedex-darkred overflow-hidden flex flex-col">
          <div className="bg-pokedex-red text-white p-4 font-pixel text-[10px] text-center border-b-4 border-pokedex-darkred flex justify-between items-center">
            <span>PokéDex - #{card.id.toString().padStart(3, '0')}</span>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-white shadow-sm"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-sm"></div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
             {/* Overlays for swipe feedback */}
             <motion.div className="absolute inset-0 bg-green-500 z-20 pointer-events-none" style={{ opacity: bgKnow }} />
             <motion.div className="absolute inset-0 bg-red-500 z-20 pointer-events-none" style={{ opacity: bgDontKnow }} />

             <div className="w-32 h-32 mb-6 relative z-10 bg-gray-100 rounded-full border-4 border-gray-300 shadow-inner flex items-center justify-center p-2">
                <img src={imageUrl} alt="Pokemon" className="w-full h-full object-contain drop-shadow-md" loading="lazy" draggable="false" />
             </div>

             <h2 className="text-lg md:text-xl font-semibold text-gray-800 text-center z-10 font-sans leading-relaxed pointer-events-none">
               {card.question}
             </h2>
             <p className="absolute bottom-4 text-gray-400 text-[10px] font-bold uppercase tracking-widest pointer-events-none">Tap to flip</p>
          </div>
        </div>

        {/* Back of the Card (Answer) */}
        <div
          className="absolute w-full h-full [backface-visibility:hidden] bg-pikachu-yellow rounded-3xl border-4 border-yellow-600 overflow-hidden flex flex-col"
          style={{ transform: 'rotateY(180deg)' }}
        >
           <div className="bg-yellow-500 text-yellow-900 p-4 font-pixel text-[10px] text-center border-b-4 border-yellow-600 shadow-sm flex justify-between items-center">
             <span>Answer</span>
             <span>#{card.id.toString().padStart(3, '0')}</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gameboy-green text-green-950 relative border-8 border-pikachu-yellow m-3 rounded-xl shadow-inner">
             {/* Overlays for swipe feedback on back too */}
             <motion.div className="absolute inset-0 bg-green-500 z-20 pointer-events-none mix-blend-multiply" style={{ opacity: bgKnow }} />
             <motion.div className="absolute inset-0 bg-red-500 z-20 pointer-events-none mix-blend-multiply" style={{ opacity: bgDontKnow }} />

             <h2 className="text-lg md:text-xl font-bold text-center z-10 font-sans max-h-full overflow-y-auto w-full pointer-events-auto">
               {card.answer}
             </h2>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
