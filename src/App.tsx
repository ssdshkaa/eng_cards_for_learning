import { useState, useCallback, useEffect } from 'react';
import { flashcardsData } from './data';
import { Card } from './components/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, RotateCcw } from 'lucide-react';

function App() {
  const [cards, setCards] = useState(flashcardsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNextCard = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prevIndex) => prevIndex + 1);
  }, []);

  const handleSwipe = useCallback((_direction: 'left' | 'right') => {
    handleNextCard();
  }, [handleNextCard]);

  const handleRestart = () => {
    setCards([...flashcardsData].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if deck is finished
      if (currentIndex >= cards.length) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowLeft') {
        handleSwipe('left');
      } else if (e.code === 'ArrowRight') {
        handleSwipe('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, cards.length, handleSwipe]);

  const currentCard = cards[currentIndex];
  const nextCard = cards[currentIndex + 1];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col overflow-hidden font-sans">
      <header className="w-full p-4 bg-pokedex-red text-white shadow-md z-50 flex items-center justify-center">
         <h1 className="font-pixel text-lg md:text-xl drop-shadow-md">PokéCards</h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center relative w-full max-w-md mx-auto p-4">
        {currentIndex < cards.length ? (
          <>
            <div className="w-full flex justify-between items-center mb-8 px-4 z-50">
               <div className="bg-white rounded-full px-4 py-1 font-bold text-gray-500 shadow-sm border border-gray-200">
                  {currentIndex + 1} / {cards.length}
               </div>
            </div>

            <div className="relative w-full h-[28rem] flex justify-center items-center">
              <AnimatePresence>
                {/* Render the next card behind for a stacked effect */}
                {nextCard && (
                  <Card
                    key={nextCard.id}
                    card={nextCard}
                    isFlipped={false}
                    onFlip={() => {}}
                    index={1}
                    onSwipe={() => {}}
                    dragEnabled={false}
                  />
                )}
                {/* Render current card */}
                {currentCard && (
                   <Card
                    key={currentCard.id}
                    card={currentCard}
                    isFlipped={isFlipped}
                    onFlip={() => setIsFlipped(!isFlipped)}
                    index={0}
                    onSwipe={handleSwipe}
                    dragEnabled={true}
                  />
                )}
              </AnimatePresence>
            </div>

             {/* Controls */}
             <div className="flex gap-8 mt-12 z-50">
               <button
                 onClick={() => handleSwipe('left')}
                 className="w-16 h-16 rounded-full bg-white text-red-500 shadow-lg border-4 border-gray-200 flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors active:scale-95"
                 aria-label="Don't Know"
               >
                  <X size={32} strokeWidth={3} />
               </button>
               <button
                 onClick={() => handleSwipe('right')}
                 className="w-16 h-16 rounded-full bg-white text-green-500 shadow-lg border-4 border-gray-200 flex items-center justify-center hover:bg-green-50 hover:border-green-200 transition-colors active:scale-95"
                 aria-label="Know"
               >
                  <Check size={32} strokeWidth={3} />
               </button>
             </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl shadow-2xl border-4 border-pikachu-yellow"
          >
             <h2 className="text-2xl font-pixel text-pokedex-red mb-6 leading-relaxed">You caught<br/>'em all!</h2>
             <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" className="w-24 h-24 mb-6 animate-bounce" />
             <p className="text-gray-600 mb-8 font-medium">You've reviewed all the flashcards in this deck.</p>
             <button
               onClick={handleRestart}
               className="flex items-center gap-2 bg-pikachu-yellow text-yellow-900 px-6 py-3 rounded-full font-bold shadow-md hover:bg-yellow-400 transition-colors active:scale-95 border-2 border-yellow-600"
             >
               <RotateCcw size={20} />
               Restart Deck
             </button>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default App;
