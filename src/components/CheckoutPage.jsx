import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, Check, Lock, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { policies } from '../data/policies';

import scrubber1 from '../assets/dovety_spin_scrubber/scrubber1.png';
import scrubber2 from '../assets/dovety_spin_scrubber/scrubber2.png';
import scrubber3 from '../assets/dovety_spin_scrubber/scrubber3.png';
import zarliLogo from '../assets/zarli_logo_white_z.webp';
import dovetyLogo from '../assets/dovety_logo.png';

const productImages = [
    scrubber1,
    scrubber2,
    scrubber3
];

const CheckoutPage = ({ triggerDiscountAnim, onSavingsPositionReady, wonPrize }) => {
    const [activePolicy, setActivePolicy] = React.useState(null);
    const [showVerifiedModal, setShowVerifiedModal] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const savingsRef = useRef(null);
    const touchStartX = useRef(null);
    const touchEndX = useRef(null);

    const handleLinkClick = (url) => {
        if (window.webkit?.messageHandlers?.zarli) {
            window.webkit.messageHandlers.zarli.postMessage({
                action: 'openURL',
                url: url
            });
        } else {
            window.open(url, '_blank');
        }
    };

    // Send savings position to parent when component mounts
    useEffect(() => {
        // ... (lines 29-39 unchanged) ...
        const timer = setTimeout(() => {
            if (savingsRef.current && onSavingsPositionReady) {
                const rect = savingsRef.current.getBoundingClientRect();
                onSavingsPositionReady({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2
                });
            }
        }, 100);
        return () => clearTimeout(timer);
    }, [onSavingsPositionReady]);

    const originalPrice = 89.99;
    const discountValue = wonPrize?.value || 45.00;
    const basePrice = Math.max(0, originalPrice - discountValue);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
    };

    const handleQuantityChange = (delta) => {
        setQuantity(prev => Math.max(1, Math.min(10, prev + delta)));
    };

    // ... (swipe handlers remain same)

    const onTouchStart = (e) => {
        touchEndX.current = null;
        touchStartX.current = e.targetTouches[0].clientX;
    };

    const onTouchMove = (e) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };

    const onTouchEnd = () => {
        if (!touchStartX.current || !touchEndX.current) return;
        const distance = touchStartX.current - touchEndX.current;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            nextImage();
        } else if (isRightSwipe) {
            prevImage();
        }
    };

    return (
        <div className="h-full bg-gray-50 flex flex-col relative font-sans overflow-hidden">
            {/* Minimal Header */}
            <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-50 shrink-0">
                <h1 className="text-lg font-bold text-gray-900">Checkout</h1>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <ShieldCheck size={14} />
                    <span className="text-xs font-medium uppercase tracking-wide">Secure</span>
                </div>
            </div>

            {/* Main Content - Flex Column to Fit Screen */}
            <div className="flex-1 px-4 py-2 w-full max-w-md mx-auto flex flex-col min-h-0">

                {/* Trust Badges (Compact) ... (unchanged) */}
                <div className="bg-[#FFF9F5] rounded-xl p-2 flex justify-between items-center divide-x divide-gray-200 shadow-sm shrink-0 mb-2">
                    {/* Free Shipping */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <Check className="text-green-600" size={14} />
                        <span className="text-green-600 font-bold text-[9px] leading-tight">Free Shipping</span>
                        <span className="text-green-600/80 text-[7px] leading-tight">30-day refund</span>
                    </div>
                    {/* Delivery Guarantee */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <ShieldCheck className="text-gray-700" size={14} />
                        <span className="text-gray-800 font-bold text-[9px] leading-tight">Guarantee</span>
                        <span className="text-gray-500 text-[7px] leading-tight">Refund for issues</span>
                    </div>
                    {/* Secure Privacy */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <Lock className="text-gray-700" size={14} />
                        <span className="text-gray-800 font-bold text-[9px] leading-tight">Secure</span>
                        <span className="text-gray-500 text-[7px] leading-tight">Encrypted pay</span>
                    </div>
                </div>

                {/* Main Card - High Emphasis */}
                <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 overflow-hidden flex flex-col shrink min-h-0 mb-3 ring-1 ring-black/5">

                    {/* Merchant Info & Policies Container - Flex 1 to take available space */}
                    <div className="flex flex-col min-h-0 overflow-hidden">
                        {/* Verified Merchant Badge (Top) */}
                        <div className="px-4 pt-3 shrink-0 relative z-10">
                            <button
                                type="button"
                                className="flex items-center gap-1.5 bg-blue-50/50 px-2 py-1 rounded-full w-fit border border-blue-100 cursor-pointer active:scale-95 transition-transform hover:bg-blue-50"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowVerifiedModal(true);
                                }}
                            >
                                <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center shadow-sm">
                                    <img src={zarliLogo} alt="Zarli" className="w-2.5 h-2.5 object-contain" />
                                </div>
                                <span className="text-[10px] font-bold text-gray-800">Verified Merchant</span>
                                <ShieldCheck size={10} className="text-blue-600 fill-blue-600/10" />
                            </button>
                        </div>

                        <div className="p-4 flex gap-4 min-h-0 items-center">
                            {/* Image Carousel - Responsive Height */}
                            <div
                                className="w-[40%] aspect-square max-h-40 bg-gray-50 rounded-xl overflow-hidden shrink-0 relative group touch-pan-y border border-gray-100 self-center shadow-inner"
                                onTouchStart={onTouchStart}
                                onTouchMove={onTouchMove}
                                onTouchEnd={onTouchEnd}
                            >
                                <img
                                    src={productImages[currentImageIndex]}
                                    alt={`Spin Scrubber view ${currentImageIndex + 1}`}
                                    className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-300 p-2"
                                />

                                {/* Navigation Arrows (Mini) */}
                                {productImages.length > 1 && (
                                    <>
                                        <button onClick={prevImage} className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-1 rounded-r opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ChevronLeft size={14} className="text-white" />
                                        </button>
                                        <button onClick={nextImage} className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-1 rounded-l opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ChevronRight size={14} className="text-white" />
                                        </button>
                                    </>
                                )}

                                {/* Dots Indicator */}
                                <div className="absolute bottom-1.5 left-0 right-0 flex justify-center gap-1">
                                    {productImages.map((_, idx) => (
                                        <div
                                            key={idx}
                                            className={`w-1.5 h-1.5 rounded-full shadow-sm transition-colors ${idx === currentImageIndex ? 'bg-black' : 'bg-black/10'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-center min-w-0 py-1">
                                {/* Title & Sold By */}
                                <div className="mb-1 shrink-0">
                                    <h3 className="font-bold text-gray-900 leading-tight text-base">Electric Spin Scrubber</h3>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <div className="w-4 h-4 rounded-full bg-white overflow-hidden border border-gray-200 flex items-center justify-center">
                                            <img src={dovetyLogo} alt="Dovety" className="w-full h-full object-contain" />
                                        </div>
                                        <span className="text-gray-500 text-[10px] font-medium">Official Store</span>
                                    </div>
                                </div>

                                {/* Stars & Sold Count */}
                                <div className="flex items-center gap-2 mb-2 shrink-0">
                                    <div className="flex text-yellow-400 drop-shadow-sm">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={11} fill="currentColor" strokeWidth={0} />
                                        ))}
                                    </div>
                                    <span className="text-gray-400 text-[9px] font-medium">
                                        (4.9)
                                    </span>
                                </div>


                                <div className="flex flex-col gap-2 shrink-0">
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-black text-gray-900 text-2xl tracking-tight">${basePrice.toFixed(2)}</span>
                                        <span className="text-xs text-gray-400 line-through font-medium">${originalPrice}</span>
                                    </div>

                                    {/* Quantity Selector */}
                                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 w-fit border border-gray-100">
                                        <button
                                            onClick={() => handleQuantityChange(-1)}
                                            className="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm border border-gray-200 text-gray-600 font-bold active:bg-gray-50"
                                        >
                                            -
                                        </button>
                                        <span className="text-sm font-bold text-gray-900 w-4 text-center">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(1)}
                                            className="w-6 h-6 flex items-center justify-center bg-black text-white rounded-md shadow-sm font-bold active:bg-gray-800"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Price Breakdown - Condensed */}
                    <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 text-xs shrink-0">
                        <div className="flex justify-between mb-1 text-gray-500">
                            <span>Subtotal</span>
                            <span>${(originalPrice * quantity).toFixed(2)}</span>
                        </div>
                        <div ref={savingsRef} className="flex justify-between mb-1 text-green-600 font-medium">
                            <span>Savings</span>
                            <span>-${((originalPrice - basePrice) * quantity).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-1 text-gray-500">
                            <span>Shipping</span>
                            <span className="text-green-600 font-medium">Free</span>
                        </div>
                        <div className="border-t border-gray-200 my-2"></div>
                        <motion.div
                            className="flex justify-between items-center text-gray-900"
                            animate={triggerDiscountAnim ? {
                                scale: [1, 1.3, 1],
                                color: ["#111827", "#16a34a", "#111827"] // Black -> Green -> Black
                            } : {}}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                        >
                            <span className="font-medium">Total</span>
                            <span className="font-black text-xl">${(basePrice * quantity).toFixed(2)}</span>
                        </motion.div>
                    </div>
                </div>

                {/* Secure Payment Section - Fixed at bottom of flex container */}
                <div className="space-y-3 mt-auto shrink-0 pb-2">
                    {/* Apple Pay Button */}
                    <button className="w-full bg-black hover:bg-gray-800 text-white h-14 rounded-2xl flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] shadow-lg shadow-black/10 border border-black/5 group">
                        <span className="font-bold text-xl tracking-wide -mb-0.5">Pay with</span>
                        {/* Apple SVG Logo */}
                        <svg className="h-6 w-auto fill-current mb-0.5" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.1-35.2-16.6-42.4-56.3-42.1-92.1zM268.1 78.5c17-25.6 13.4-45.7 30.2-54.8 16-10.4 46.2-27 75.6-22.7-3.2 42.6-26.5 76-50.6 88.1-18.7 10.4-38.6 19.3-55.2 22.7-5.3-26.4-4.8-28.5 0-33.3z" />
                        </svg>
                    </button>

                    <div className="relative flex py-1 items-center px-4">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-400 text-[10px] uppercase font-medium tracking-wide">Or pay with card</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    {/* Credit Card Button (Secondary) */}
                    <button className="w-full bg-white border border-gray-300 text-gray-700 h-12 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center gap-2 text-sm">
                        <span>Pay with Credit Card</span>
                    </button>

                    {/* Trust Footer */}
                    <div className="text-center pt-1 pb-2">
                        <p className="text-gray-400 text-[8px] flex items-center justify-center gap-1">
                            <Lock size={8} /> Secure 256-bit SSL Encryption
                        </p>
                    </div>
                </div>

            </div>

            {/* Policy Modal (Webview/Local Content) */}
            <AnimatePresence>
                {activePolicy && (
                    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-white w-full max-w-lg h-[80vh] rounded-t-2xl sm:rounded-2xl flex flex-col overflow-hidden shadow-2xl"
                        >
                            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                                <h3 className="font-bold text-gray-800 text-lg">{policies[activePolicy].title}</h3>
                                <button
                                    onClick={() => setActivePolicy(null)}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center font-bold"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="flex-1 bg-white p-6 overflow-y-auto">
                                {/* Render local content securely */}
                                <div
                                    className="prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: policies[activePolicy].content }}
                                />
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Verified Merchant Modal */}
                {showVerifiedModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] bg-black/35 backdrop-blur-sm flex items-center justify-center p-5"
                        onClick={() => setShowVerifiedModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="relative text-left bg-white/98 backdrop-blur-md px-5 pt-6 pb-5 rounded-3xl shadow-2xl border border-white/80 w-[280px] max-w-[90%]"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-3 right-3 w-7 h-7 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center font-bold text-sm hover:bg-gray-200 transition-colors"
                                onClick={() => setShowVerifiedModal(false)}
                            >
                                ✕
                            </button>
                            <div className="flex items-center gap-2.5 mb-3">
                                <img src={zarliLogo} alt="Zarli" className="w-5 h-5 rounded-full bg-black object-contain" />
                                <h3 className="text-[15px] font-extrabold text-gray-900 -tracking-[0.02em] m-0">About Zarli AI</h3>
                            </div>
                            <p className="text-[11.5px] leading-relaxed text-gray-800 mb-2.5">
                                Zarli AI powers the next generation of interactive commerce. We partner with verified brands to provide <strong>authenticated deals</strong> and a <strong>secure, seamless checkout</strong>.
                            </p>
                            <p className="text-[11.5px] leading-relaxed text-gray-800 mb-0">
                                Every discount you see here is unlocked by you and verified by our platform.
                            </p>
                            <div className="mt-3 pt-2 border-t border-gray-100 text-[10px] text-gray-500 leading-relaxed">
                                Questions? Reach out at <span onClick={() => handleLinkClick("mailto:founders@zarli.ai")} className="text-orange-500 font-bold cursor-pointer">founders@zarli.ai</span>
                                <br />
                                <span onClick={() => handleLinkClick("https://zarli.ai/privacy-policy")} className="underline mr-2 cursor-pointer text-gray-500">Privacy Policy</span>
                                <span className="text-gray-300">|</span>
                                <span onClick={() => handleLinkClick("https://zarli.ai/terms-of-service")} className="underline ml-2 cursor-pointer text-gray-500">Terms of Service</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CheckoutPage;
