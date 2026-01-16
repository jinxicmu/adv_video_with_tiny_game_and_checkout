import React, { useState } from 'react';
import HookVideo from './components/HookVideo';
import MysteryGame from './components/MysteryGame';
import CheckoutPage from './components/CheckoutPage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  // Game Phases: 'HOOK' -> 'GAME' -> 'CHECKOUT'
  const [phase, setPhase] = useState('HOOK');

  const handleHookComplete = () => {
    setPhase('GAME');
  };

  const handleGameComplete = () => {
    setPhase('CHECKOUT');
  };

  return (
    <div className="w-full h-full bg-black text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'HOOK' && (
          <motion.div
            key="hook"
            className="w-full h-full"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HookVideo onComplete={handleHookComplete} />
          </motion.div>
        )}

        {phase === 'GAME' && (
          <motion.div
            key="game"
            className="w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <MysteryGame onWin={handleGameComplete} />
          </motion.div>
        )}

        {phase === 'CHECKOUT' && (
          <motion.div
            key="checkout"
            className="h-full overflow-y-auto bg-gray-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <CheckoutPage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
