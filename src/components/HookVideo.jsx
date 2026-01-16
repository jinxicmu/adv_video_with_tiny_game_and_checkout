import React, { useRef, useEffect, useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';

const HookVideo = ({ onComplete }) => {
    const videoRef = useRef(null);
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch(err => {
                console.log("Auto-play failed:", err);
            });
        }
    }, []);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    return (
        <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
            <video
                ref={videoRef}
                src="/assets/hook.mp4"
                className="w-full h-full object-cover"
                playsInline
                muted={isMuted}
                onEnded={onComplete}
            />

            {/* Top Left Mute Toggle */}
            <div
                className="absolute top-6 left-6 z-30 bg-black/40 p-2 rounded-full text-white cursor-pointer backdrop-blur-sm"
                onClick={toggleMute}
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
