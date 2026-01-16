import React, { useState } from 'react';
import HookVideo from './components/HookVideo';
import MysteryGame from './components/MysteryGame';
import CheckoutPage from './components/CheckoutPage';
import FlyingCoupon from './components/FlyingCoupon';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  // Game Phases: 'HOOK' -> 'GAME' -> 'CHECKOUT'
  const [phase, setPhase] = useState('HOOK');
  const [showFlyingCoupon, setShowFlyingCoupon] = useState(false);
  const [triggerDiscountAnim, setTriggerDiscountAnim] = useState(false);
  const [savingsPosition, setSavingsPosition] = useState(null);

  const handleHookComplete = () => {
    setPhase('GAME');
  };

  const handleGameComplete = () => {
    setShowFlyingCoupon(true);
    // Slight delay before switching phase so the coupon starts flying as the page transitions
    setTimeout(() => {
      setPhase('CHECKOUT');
    }, 100);
  };

  const handleCouponComplete = () => {
    setShowFlyingCoupon(false);
    setTriggerDiscountAnim(true);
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
            className="h-full w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <CheckoutPage
              triggerDiscountAnim={triggerDiscountAnim}
              onSavingsPositionReady={setSavingsPosition}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flying Coupon Overlay */}
      {showFlyingCoupon && (
        <FlyingCoupon
          onComplete={handleCouponComplete}
          targetPosition={savingsPosition}
        />
      )}
    </div>
  );
}

export default App;
