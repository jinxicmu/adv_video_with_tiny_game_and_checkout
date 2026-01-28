import React, { useRef, useEffect, useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import hookVideo from '../assets/hook.mp4';

import { logClick } from '../utils/logger';

const HookVideo = ({ onComplete, timeElapsed }) => {
    const videoRef = useRef(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    // Track if we already logged the video click (optional, but user said "every click", so maybe log every click on the video container?)
    // User: "1st stage: video play, log clickContext as "Product_Video", clicktarget as "video_screen""
    // Assuming logging every tap is fine.

    useEffect(() => {
        const attemptPlay = async () => {
            if (!videoRef.current) return;

            try {
                // Try playing unmuted first
                await videoRef.current.play();
                setIsPlaying(true);
            } catch (err) {
                console.log("Unmuted autoplay failed, falling back to muted:", err);
                // Fallback: Mute and try again
                if (videoRef.current) {
                    videoRef.current.muted = true;
                    setIsMuted(true);
                    try {
                        await videoRef.current.play();
                        setIsPlaying(true);
                    } catch (retryErr) {
                        console.error("Autoplay completely failed:", retryErr);
                    }
                }
            }
        };

        attemptPlay();
    }, []);

    const handleMuteToggle = (e) => {
        e.stopPropagation();
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    const handleVideoClick = () => {
        logClick("Product_Video", "video_screen", timeElapsed);
        if (videoRef.current && isMuted) {
            videoRef.current.muted = false;
            setIsMuted(false);
        }
    };

    return (
        <div
            className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center cursor-pointer"
            onClick={handleVideoClick}
        >
            <video
                ref={videoRef}
                src={hookVideo}
                className="w-full h-full object-cover"
                playsInline
                muted={isMuted}
                onEnded={onComplete}
            />

            {/* Top Left Mute Toggle */}
            <div
                className="absolute top-6 left-6 z-30 bg-black/40 p-2 rounded-full text-white cursor-pointer backdrop-blur-sm hover:scale-105 active:scale-95 transition-transform"
                onClick={handleMuteToggle}
            >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </div>

            {/* Loading state */}
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black">
                    <div className="text-white text-lg font-bold animate-pulse">Loading...</div>
                </div>
            )}
        </div>
    );
};

export default HookVideo;
