import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import CouponCard from './CouponCard';

const FlyingCoupon = ({ onComplete, targetPosition }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete && onComplete();
        }, 1200); // Animation duration + buffer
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
            transition={{ delay: 0.9, duration: 0.3 }} // Fade out at the very end
        >
            <motion.div
                initial={{ scale: 1.2, y: 0, x: 0, rotate: 0 }}
                animate={{
                    scale: 0.2,
                    y: targetY,
                    x: targetX,
                    rotate: 720
                }}
                transition={{
                    duration: 1.0,
                    ease: "easeInOut",
                    type: "spring",
                    stiffness: 50,
                    damping: 15
                }}
            >
                <CouponCard />
            </motion.div>
        </motion.div>
    );
};

export default FlyingCoupon;
