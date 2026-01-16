import React, { useState, useEffect, useRef } from 'react';
import ScratchCard from './ScratchCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand } from 'lucide-react'; // For finger hint
import winSound from '../assets/win.mp3';
import { triggerHaptic, HAPTIC_PATTERNS } from '../utils/haptics';

const MysteryGame = ({ onWin }) => {
    useEffect(() => { console.log("MysteryGame MOUNTED at", new Date().toISOString()); }, []);
    const [timeLeft, setTimeLeft] = useState(10);
    const [gameActive, setGameActive] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [revealedCardId, setRevealedCardId] = useState(null);
    const [showHint, setShowHint] = useState(true);
    const [showWinOverlay, setShowWinOverlay] = useState(false);

    // Audio Refs using imported asset (inlined)
    const winAudioRef = useRef(new Audio(winSound));

    // Cards state
    const cards = [1, 2, 3, 4];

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

    const handleWin = () => {
        setGameActive(false);

        // Success Haptics (Addictive pattern: short-short-long)
        triggerHaptic(HAPTIC_PATTERNS.WIN_PULSE);

        // Play Win Sound
        winAudioRef.current.play().catch(e => console.log("Win sound failed:", e));

        // Start animation
        setShowWinOverlay(true);
        setTimeout(() => {
            onWin();
        }, 2000); // 2s expansion animation
    };

    const handleInteraction = (interacting) => {
        if (!gameActive) return;
        setIsPaused(interacting);
        if (interacting && showHint) setShowHint(false);
    };

    const onCardInteract = () => {
        // Legacy handled by handleInteraction now
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-gray-900 p-4 relative">
            {/* Header / Timer */}
            <div className="absolute top-8 w-full px-6 flex justify-between items-center z-20">
                <h2 className="text-white text-xl font-bold">Scratch & Win!</h2>
                <div className={`text - 3xl font - mono font - bold ${timeLeft <= 3 ? 'text-red-500 animate-pulse' : 'text-yellow-400'} `}>
                    00:{timeLeft.toString().padStart(2, '0')}
                </div>
            </div>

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
                            onReveal={() => handleWin(id)}
                            onInteract={handleInteraction}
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
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            initial={{ scale: 0.2, y: 100, rotate: -10 }}
                            animate={{ scale: 1.2, y: 0, rotate: 0 }}
                            transition={{ duration: 1.5, type: "spring", bounce: 0.5 }}
                            className="w-80 h-80 rounded-2xl bg-gradient-to-br from-yellow-200 to-yellow-500 shadow-[0_0_50px_rgba(255,215,0,0.6)] flex flex-col items-center justify-center border-4 border-white p-4"
                        >
                            <span className="text-6xl font-black text-red-600 drop-shadow-md mb-2">50%</span>
                            <span className="text-4xl font-black text-red-600 drop-shadow-md mb-4">OFF</span>
                            <span className="text-lg font-bold text-gray-900 uppercase tracking-widest bg-white/30 px-4 py-1 rounded-full">Spin Scrubber</span>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MysteryGame;
