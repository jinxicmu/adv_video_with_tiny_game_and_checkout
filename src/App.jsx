import React, { useState, useEffect, useRef } from 'react';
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

  const [wonPrize, setWonPrize] = useState(null);

  const handleGameComplete = (prize) => {
    setWonPrize(prize);
    setShowFlyingCoupon(true);
    // Higher delay so the coupon stays in the middle for a bit before the flight begins
    setTimeout(() => {
      setPhase('CHECKOUT');
    }, 1500);
  };

  const handleCouponComplete = () => {
    setShowFlyingCoupon(false);
    setTriggerDiscountAnim(true);
  };

  // Global Navigation State: 'hidden' -> 'visit' -> 'continue'
  const [navState, setNavState] = useState('hidden');

  // 1. Timer: Show "Visit Website" after 30s
  // 1. Timer: Show "Visit Website" after 30s (Pause aware)
  const [isPaused, setIsPaused] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  React.useEffect(() => {
    // Basic interval to increment time if not paused
    const interval = setInterval(() => {
      if (!isPaused && navState === 'hidden') {
        setTimeElapsed(prev => {
          if (prev >= 30) {
            setNavState('visit');
            return prev;
          }
          return prev + 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, navState]);

  // 2. MRAID / Zarli Bridge Setup
  React.useEffect(() => {
    // Hide SDK Close Button immediately
    if (window.webkit?.messageHandlers?.zarli) {
      window.webkit.messageHandlers.zarli.postMessage({
        useCustomClose: true
      });
    }

    const handleViewableChange = (event) => {
      console.log("App: Viewable Change Detected", event);
      const isViewable = event.detail?.isViewable;

      // Update Paused State
      if (typeof isViewable === 'boolean') {
        setIsPaused(!isViewable);
      }

      // If we were in 'visit' state (user clicked) and returned, move to 'continue'
      if (isViewable && navState === 'visit') {
        setNavState('continue');
      }
    };

    window.addEventListener('zarli_viewableChange', handleViewableChange);
    return () => window.removeEventListener('zarli_viewableChange', handleViewableChange);
  }, [navState]);

  const handleVisitWebsite = () => {
    // Call SDK to open URL
    if (window.webkit?.messageHandlers?.zarli) {
      window.webkit.messageHandlers.zarli.postMessage({
        action: 'openURL',
        url: "https://dovety.com/products/dovety-electric-spin-scrubber?variant=46099189760253"
      });
      // Optimistically switch to continue?? Usually we wait for viewableChange
      // But strict MRAID might not fire it reliably if not fully compliant.
      // Let's rely on the event listener for now.
    } else {
      console.log("Mock: Opening URL");
      setNavState('continue');
    }
  };

  const handleRedirect = () => {
    console.log("Redirecting to Interactive Ad Store...");
    window.location.href = 'interactive_ad_store/index.html';
  };

  return (
    <div className="App w-full h-full overflow-hidden relative">
      {/* Global Navigation Overlay */}
      <AnimatePresence>
        {navState !== 'hidden' && (
          <motion.div
            className="absolute top-3 left-3 z-[100]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {navState === 'visit' && (
              <button
                onClick={handleVisitWebsite}
                className="flex items-center gap-1 px-2.5 py-1 bg-black/60 border border-white/20 backdrop-blur-md rounded-full text-white text-[11px] font-medium hover:bg-black/80 transition-colors shadow-sm"
              >
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <polygon points="5 4 15 12 5 20 5 4"></polygon>
                  <rect x="19" y="4" width="2" height="16"></rect>
                </svg>
                <span>Official Store</span>
              </button>
            )}
            {navState === 'continue' && (
              <button
                onClick={handleRedirect}
                className="flex items-center gap-1 px-2.5 py-1 bg-black/60 border border-white/20 backdrop-blur-md rounded-full text-white text-[11px] font-medium hover:bg-black/80 transition-colors shadow-sm"
              >
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <polygon points="5 4 15 12 5 20 5 4"></polygon>
                  <rect x="19" y="4" width="2" height="16"></rect>
                </svg>
                <span>Continue</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {phase === 'HOOK' && (
          <motion.div
            key="hook"
            className="w-full h-full"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HookVideo onComplete={handleHookComplete} timeElapsed={timeElapsed} />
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
            <MysteryGame onWin={handleGameComplete} timeElapsed={timeElapsed} />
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
              wonPrize={wonPrize}
              timeElapsed={timeElapsed}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flying Coupon Overlay */}
      {showFlyingCoupon && (
        <FlyingCoupon
          onComplete={handleCouponComplete}
          targetPosition={savingsPosition}
          discountLabel={wonPrize?.label}
        />
      )}
    </div>
  );
}

export default App;

