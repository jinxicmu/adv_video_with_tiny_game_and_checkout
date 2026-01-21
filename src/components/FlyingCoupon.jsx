import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import CouponCard from './CouponCard';

const FlyingCoupon = ({ onComplete, targetPosition, discountLabel }) => {
    const totalDuration = 2.5; // Total duration of the entire sequence

    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete && onComplete();
        }, (totalDuration + 0.2) * 1000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    // Calculate target position relative to center
    const centerY = window.innerHeight / 2;
    const centerX = window.innerWidth / 2;

    const targetY = targetPosition ? (targetPosition.y - centerY) : (window.innerHeight / 2 - 100);
    const targetX = targetPosition ? (targetPosition.x - centerX) : 0;

    return (
        <motion.div
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: totalDuration - 0.3, duration: 0.3 }}
        >
            <motion.div
                initial={{ scale: 0, opacity: 0, y: 0, x: 0, rotate: 0 }}
                animate={{
                    scale: [0, 1.2, 1.2, 0.2],
                    opacity: [0, 1, 1, 0],
                    y: [0, 0, 0, targetY],
                    x: [0, 0, 0, targetX],
                    rotate: [0, 0, 0, 720]
                }}
                transition={{
                    duration: totalDuration,
                    times: [0, 0.2, 0.6, 1], // 0.5s pop in, 1s stay, 1s fly
                    ease: "easeInOut"
                }}
            >
                <CouponCard discountLabel={discountLabel} />
            </motion.div>
        </motion.div>
    );
};

export default FlyingCoupon;
