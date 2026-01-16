import React, { useRef, useEffect, useState } from 'react';
import lotteryCover from '../assets/lottery_cover.png';

const ScratchCard = ({
    width,
    height,
    coverColor = "#CCCCCC",
    onReveal,
    onInteract,
    isAutoRevealing = false
}) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const isDrawing = useRef(false);
    const lastPoint = useRef(null);
    const lastHapticTime = useRef(0);

    // Initialize Canvas with Lottery Cover Image
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Load Lottery Ticket Cover
        const image = new Image();
        image.src = lotteryCover;
        image.onload = () => {
            // Draw image to cover the canvas
            ctx.drawImage(image, 0, 0, width, height);
        };

        // Fallback fill
        ctx.fillStyle = coverColor;
        ctx.fillRect(0, 0, width, height);

    }, [width, height, coverColor]);


    // Audio refs
    const winAudio = useRef(new Audio('/assets/win.mp3'));

    const playSound = (type) => {
        try {
            if (type === 'win') {
                winAudio.current.volume = 1.0;
                winAudio.current.play().catch(() => { });
            }
        } catch (err) {
            console.warn("Audio playback failed:", err);
        }
    };

    // Handle Auto Reveal
    useEffect(() => {
        if (isAutoRevealing && !isRevealed) {
            const canvas = canvasRef.current;
            if (canvas) {
                canvas.style.transition = 'opacity 1s ease-out';
                canvas.style.opacity = '0';
                setTimeout(() => {
                    setIsRevealed(true);
                    onReveal && onReveal();
                    playSound('win');
                }, 1000);
            }
        }
    }, [isAutoRevealing, isRevealed, onReveal]);

    const getBrushPos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    };

    const checkRevealProgress = () => {
        if (isRevealed) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, width, height);
        const boxSize = width * height;
        let clearedPixels = 0;

        // Check alpha channel (every 4th byte)
        // Optimization: Check every 10th pixel to improve perf
        for (let i = 3; i < imageData.data.length; i += 40) {
            if (imageData.data[i] === 0) clearedPixels++;
        }

        // Adjust total pixel count based on sampling
        const totalSampled = boxSize / 10;
        const percentage = (clearedPixels / totalSampled) * 100;

        if (percentage > 40) { // Reveal threshold
            setIsRevealed(true);
            canvas.style.transition = 'opacity 0.5s ease-out';
            canvas.style.opacity = '0';
            onReveal && onReveal();

            playSound('win');
            // Haptic feedback for win
            if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        }
    };

    const handleMouseDown = (e) => {
        if (isRevealed || isAutoRevealing) return;
        isDrawing.current = true;
        lastPoint.current = getBrushPos(e);

        onInteract && onInteract(true);

        // Haptic feedback on start scratch
        if (navigator.vibrate) navigator.vibrate(20);
    };



    const handleMouseMove = (e) => {
        if (!isDrawing.current || isRevealed || isAutoRevealing) return;
        // e.preventDefault(); // Handled by non-passive listener in useEffect

        const currentPoint = getBrushPos(e);
        const ctx = canvasRef.current.getContext('2d');

        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 40; // Increased brush size for easier clearing
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
        ctx.lineTo(currentPoint.x, currentPoint.y);
        ctx.stroke();

        lastPoint.current = currentPoint;

        // Continuous Haptic Feedback
        const now = Date.now();
        if (navigator.vibrate && now - lastHapticTime.current > 40) { // Throttle to ~25fps equivalent for haptics
            navigator.vibrate(5); // Very short, sharp tick
            lastHapticTime.current = now;
        }
    };

    const handleMouseUp = () => {
        if (!isDrawing.current) return;
        isDrawing.current = false;
        onInteract && onInteract(false);
        checkRevealProgress();
    };

    // Attach non-passive touch listeners to prevent scrolling while scratching
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleTouchMove = (e) => {
            // Only prevent default if we are actually drawing
            if (isDrawing.current) {
                e.preventDefault();
            }
            handleMouseMove(e);
        };
        const handleTouchStart = (e) => {
            handleMouseDown(e);
        };
        const handleTouchEnd = (e) => handleMouseUp(e);

        canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
        canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
        canvas.addEventListener('touchend', handleTouchEnd);
        canvas.addEventListener('touchcancel', handleTouchEnd);

        return () => {
            canvas.removeEventListener('touchstart', handleTouchStart);
            canvas.removeEventListener('touchmove', handleTouchMove);
            canvas.removeEventListener('touchend', handleTouchEnd);
            canvas.removeEventListener('touchcancel', handleTouchEnd);
        };
    }, [isRevealed, isAutoRevealing, width, height]);

    return (
        <div
            className={`relative rounded-xl overflow-hidden shadow-lg cursor-pointer transform transition-transform w-full h-full active:scale-95`}
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
        >
            {/* Prize Content (Hidden Underneath) */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 to-yellow-300 flex flex-col items-center justify-center p-2 text-center pointer-events-none select-none">
                <span className="text-3xl font-bold text-red-600">50% OFF</span>
                <span className="text-xs font-semibold text-gray-800">Spin Scrubber</span>
            </div>

            {/* Scratch Layer */}
            <canvas
                ref={canvasRef}
                width={width}
                height={height}
                className="absolute inset-0 z-10 touch-none w-full h-full"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            />
        </div>
    );
};

export default ScratchCard;
