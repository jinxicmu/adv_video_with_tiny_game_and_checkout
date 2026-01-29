import React, { useState, useEffect, useRef } from 'react';
import { logClick } from '../utils/logger';
import ScratchCard from './ScratchCard';
import CouponCard from './CouponCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand } from 'lucide-react'; // For finger hint
import winSound from '../assets/win.mp3';
import { triggerHaptic, HAPTIC_PATTERNS } from '../utils/haptics';

const MysteryGame = ({ onWin, timeElapsed }) => {
    const [timeLeft, setTimeLeft] = useState(10);
    const [gameActive, setGameActive] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [revealedCardId, setRevealedCardId] = useState(null);
    const [showHint, setShowHint] = useState(true);
    const [showWinOverlay, setShowWinOverlay] = useState(false);

    // Audio Refs using imported asset (inlined)
    const winAudioRef = useRef(new Audio(winSound));
    const lastLogTime = useRef(-1.1); // Initialize to allow first log at 0
    const MIN_LOG_INTERVAL_DURING_SCRACH = 2.0; // Minimum time interval between logs
    // Cards state
    const cards = [1, 2, 3, 4];

    // MRAID / Zarli Bridge Setup
    useEffect(() => {
        // 1. Tell SDK we will handle the close button
        if (window.webkit?.messageHandlers?.zarli) {
            window.webkit.messageHandlers.zarli.postMessage({
                useCustomClose: true
            });
        }

        // 2. Listen for viewableChange (Return from Safari)
        const handleViewableChange = (event) => {
            console.log("Creative: Viewable Change Detected", event);
            // When we return from Safari, we advance to the "Continue" state
            setGameState('continue');
        };

        window.addEventListener('zarli_viewableChange', handleViewableChange);
        return () => window.removeEventListener('zarli_viewableChange', handleViewableChange);
    }, []);

    // Interactive State: 'playing' -> 'won' (Visit) -> 'continue' (>>>) -> 'end' (X)
    const [gameState, setGameState] = useState('playing');

    // Timer
    useEffect(() => {
        if (!gameActive || timeLeft <= 0 || isPaused) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    handleTimeout();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [gameActive, timeLeft, isPaused]);

    const handleTimeout = () => {
        // Auto select random card
        const randomCard = Math.floor(Math.random() * 4) + 1;
        setRevealedCardId(randomCard);
        setTimeout(() => {
            handleWin(randomCard);
        }, 1500); // Wait for auto-reveal animation
    };

    // Prize Configuration
    const PRIZES = [
        { id: 'p1', label: "$45\nOFF", value: 45.00 },
        { id: 'p2', label: "$46\nOFF", value: 46.00 },
        { id: 'p3', label: "$44\nOFF", value: 44.00 },
        { id: 'p4', label: "$48\nOFF", value: 48.00 }
    ];

    // Select prize based on card ID (randomized mapping)
    const getPrizeForCard = (cardId) => {
        // Simple deterministic mapping for demo or random
        return PRIZES[(cardId - 1) % PRIZES.length];
    };

    const handleWin = (cardId) => {
        setGameActive(false);
        setGameState('won');

        const prize = getPrizeForCard(cardId || revealedCardId || 1);
        setWonPrize(prize);

        // Success Haptics
        triggerHaptic(HAPTIC_PATTERNS.WIN_PULSE);

        // Play Win Sound
        winAudioRef.current.play().catch(e => console.log("Win sound failed:", e));

        // Start animation
        setShowWinOverlay(true);

        // Notify Parent to proceed to Checkout
        if (onWin) {
            onWin(prize);
        }
    };

    const [wonPrize, setWonPrize] = useState(PRIZES[0]);

    // Removed local navigation logic (handled in App.jsx)

    const handleClose = () => {
        if (window.webkit?.messageHandlers?.zarli) {
            window.webkit.messageHandlers.zarli.postMessage("close");
        } else {
            console.log("Mock: Closing Ad");
        }
    };

    const handleCardInteraction = (index, interacting) => {
        if (!gameActive) return;
        setIsPaused(interacting);
        if (interacting && showHint) setShowHint(false);

        if (interacting) {
            if (timeElapsed - lastLogTime.current >= MIN_LOG_INTERVAL_DURING_SCRACH) {
                const targets = ["top_left_card", "top_right_card", "bottom_left_card", "bottom_right_card"];
                const target = targets[index];
                if (target) {
                    logClick("game_play_scrach_card", target, timeElapsed);
                    lastLogTime.current = timeElapsed;
                }
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-gray-900 p-4 relative">
            {/* Header / Timer */}
            <div className="absolute top-8 w-full px-6 flex justify-between items-center z-20">
                <h2 className="text-white text-xl font-bold">Scratch & Win!</h2>
                <div className={`text-3xl font-mono font-bold ${timeLeft <= 3 ? 'text-red-500 animate-pulse' : 'text-yellow-400'}`}>
                    00:{timeLeft.toString().padStart(2, '0')}
                </div>
            </div>

            {/* Top-Left Overlay Button Container - REMOVED (Moved to App.jsx) */}


            {/* Instructions */}
            <p className="mb-6 text-white text-2xl font-black text-center drop-shadow-md px-4 uppercase tracking-wider animate-pulse">
                Scratch to reveal your exclusive deal!
            </p>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-[320px] aspect-square">
                {cards.map((id, index) => (
                    <div key={id} className="relative w-full h-full">
                        <ScratchCard
                            width={300} // Internal canvas resolution
                            height={300}
                            coverColor="#E5E7EB"
                            isAutoRevealing={revealedCardId === id}
                            prizeLabel={getPrizeForCard(id).label}
                            onReveal={() => handleWin(id)}
                            onInteract={(interacting) => handleCardInteraction(index, interacting)}
                        />



                        {/* Finger Hint on first card */}
                        {index === 0 && showHint && (
                            <motion.div
                                initial={{ opacity: 0, x: 20, y: 20 }}
                                animate={{ opacity: 1, x: 80, y: 80 }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 1.5,
                                    repeatType: "reverse"
                                }}
                                className="absolute top-0 left-0 z-30 pointer-events-none text-white drop-shadow-lg"
                            >
                                <Hand size={64} className="fill-current text-white/90 transform rotate-12" />
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>



            {/* Win Animation Overlay */}
            <AnimatePresence>
                {showWinOverlay && (
                    <motion.div
                        className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            initial={{ scale: 0.2, y: 100, rotate: -10 }}
                            animate={{ scale: 1.2, y: 0, rotate: 0 }}
                            transition={{ duration: 1.5, type: "spring", bounce: 0.5 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <CouponCard discountLabel={wonPrize.label} />

                            {/* Button is now in Top Left, removed from here */}

                            {gameState === 'end' && (
                                <div className="flex flex-col items-center gap-2">
                                    <p className="text-white font-bold">Thanks for playing!</p>
                                    <button
                                        onClick={handleClose}
                                        className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white font-bold text-xl border border-white/50"
                                    >
                                        ✕
                                    </button>
                                </div>
                            )}

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MysteryGame;
