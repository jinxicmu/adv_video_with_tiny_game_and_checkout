import React, { useState, useRef } from 'react';
import { ShieldCheck, Check, Lock, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { policies } from '../data/policies';

import scrubber1 from '../assets/dovety_spin_scrubber/scrubber1.png';
import scrubber2 from '../assets/dovety_spin_scrubber/scrubber2.png';
import scrubber3 from '../assets/dovety_spin_scrubber/scrubber3.png';
import zarliLogo from '../assets/zarli_logo_white_z.png';
import dovetyLogo from '../assets/dovety_logo.png';

const productImages = [
    scrubber1,
    scrubber2,
    scrubber3
];

const CheckoutPage = () => {
    const [activePolicy, setActivePolicy] = React.useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const touchStartX = useRef(null);
    const touchEndX = useRef(null);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
    };

    // Swipe handlers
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
        <div className="h-full bg-gray-50 flex flex-col relative font-sans overflow-y-auto overscroll-none touch-pan-y">
            {/* Minimal Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shrink-0">
                <h1 className="text-lg font-bold text-gray-900">Checkout</h1>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <ShieldCheck size={14} />
                    <span className="text-xs font-medium uppercase tracking-wide">Secure</span>
                </div>
            </div>

            <div className="flex-1 p-4 max-w-md mx-auto w-full flex flex-col gap-4">

                {/* Trust Badges (Compact) */}
                <div className="bg-[#FFF9F5] rounded-xl p-2.5 flex justify-between items-center divide-x divide-gray-200 shadow-sm">
                    {/* Free Shipping */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <Check className="text-green-600" size={16} />
                        <span className="text-green-600 font-bold text-[10px] leading-tight">Free Shipping</span>
                        <span className="text-green-600/80 text-[8px] leading-tight">30-day no delivery refund</span>
                    </div>

                    {/* Delivery Guarantee */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <ShieldCheck className="text-gray-700" size={16} />
                        <span className="text-gray-800 font-bold text-[10px] leading-tight">Delivery Guarantee</span>
                        <span className="text-gray-500 text-[8px] leading-tight">Refund for any issue</span>
                    </div>

                    {/* Secure Privacy */}
                    <div className="flex-1 px-1 flex flex-col items-center text-center gap-0.5">
                        <Lock className="text-gray-700" size={16} />
                        <span className="text-gray-800 font-bold text-[10px] leading-tight">Secure privacy</span>
                        <span className="text-gray-500 text-[8px] leading-tight">Encrypted payment</span>
                    </div>
                </div>

                {/* Order Summary Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Merchant Info & Policies Container (New Layout) */}
                    <div className="flex flex-col">
                        {/* Verified Merchant Badge (Top) */}
                        <div className="px-4 pt-4 pb-0">
                            <div className="flex items-center gap-1.5 bg-black/5 px-2 py-1 rounded-md w-fit">
                                <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center">
                                    <img src={zarliLogo} alt="Zarli" className="w-2.5 h-2.5 object-contain" />
                                </div>
                                <span className="text-[10px] font-semibold text-gray-700">Verified Merchant by Zarli</span>
                                <ShieldCheck size={10} className="text-blue-600 fill-blue-600/10" />
                            </div>
                        </div>

                        <div className="p-4 flex gap-4">
                            {/* Image Carousel */}
                            <div
                                className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative group touch-pan-y border border-gray-200"
                                onTouchStart={onTouchStart}
                                onTouchMove={onTouchMove}
                                onTouchEnd={onTouchEnd}
                            >
                                <img
                                    src={productImages[currentImageIndex]}
                                    alt={`Spin Scrubber view ${currentImageIndex + 1}`}
                                    className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-300"
                                />

                                {/* Navigation Arrows (Mini) */}
                                {productImages.length > 1 && (
                                    <>
                                        <button onClick={prevImage} className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-0.5 rounded-r opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ChevronLeft size={16} className="text-white" />
                                        </button>
                                        <button onClick={nextImage} className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-0.5 rounded-l opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ChevronRight size={16} className="text-white" />
                                        </button>
                                    </>
                                )}

                                {/* Dots Indicator */}
                                <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-1">
                                    {productImages.map((_, idx) => (
                                        <div
                                            key={idx}
                                            className={`w-1.5 h-1.5 rounded-full shadow-sm transition-colors ${idx === currentImageIndex ? 'bg-black' : 'bg-white/80'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-center">
                                {/* Title & Sold By */}
                                <div className="mb-1">
                                    <h3 className="font-semibold text-gray-900 leading-tight">Dovety - Electric Spin Scrubber</h3>
                                    <div className="flex items-center gap-1 mt-0.5">
                                        <span className="text-gray-500 text-[10px]">Sold by:</span>
                                        <img src={dovetyLogo} alt="Dovety" className="h-4 object-contain opacity-80" />
                                    </div>
                                </div>

                                {/* Stars & Sold Count */}
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="flex text-black">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                                        ))}
                                    </div>
                                    <span className="bg-[#FFF0E0] text-[#FF6B00] text-[10px] font-bold px-1.5 py-0.5 rounded">
                                        82.5K+ sold
                                    </span>
                                </div>


                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-gray-900">$24.99</span>
                                    <span className="text-sm text-gray-400 line-through">$49.99</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded ml-auto">
                                        -50%
                                    </span>
                                </div>

                                {/* Policy Buttons */}
                                <div className="flex gap-3 text-[10px] text-gray-400 mt-3">
                                    <button onClick={() => setActivePolicy('shipping')} className="underline hover:text-gray-600">
                                        Shipping Policy
                                    </button>
                                    <button onClick={() => setActivePolicy('refund')} className="underline hover:text-gray-600">
                                        Refund Policy
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="bg-gray-50/50 px-4 py-3 border-t border-gray-100 text-sm">
                        <div className="flex justify-between mb-1 text-gray-500">
                            <span>Subtotal</span>
                            <span>$49.99</span>
                        </div>
                        <div className="flex justify-between mb-1 text-green-600 font-medium">
                            <span>Discount</span>
                            <span>-$25.00</span>
                        </div>
                        <div className="flex justify-between mb-1 text-gray-500">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="border-t border-gray-200 my-2"></div>
                        <div className="flex justify-between font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>$24.99</span>
                        </div>
                    </div>
                </div>

                {/* Secure Payment Section */}
                <div className="space-y-3 mt-4">
                    {/* Apple Pay Button */}
                    <button className="w-full bg-black hover:bg-gray-900 text-white h-14 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-md">
                        {/* Apple SVG Logo */}
                        <svg className="h-6 w-auto fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.1-35.2-16.6-42.4-56.3-42.1-92.1zM268.1 78.5c17-25.6 13.4-45.7 30.2-54.8 16-10.4 46.2-27 75.6-22.7-3.2 42.6-26.5 76-50.6 88.1-18.7 10.4-38.6 19.3-55.2 22.7-5.3-26.4-4.8-28.5 0-33.3z" />
                        </svg>
                        <span className="font-medium text-lg tracking-wide">Pay</span>
                    </button>

                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-400 text-xs uppercase">Or pay with card</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    {/* Credit Card Button (Secondary) */}
                    <button className="w-full bg-white border border-gray-300 text-gray-700 h-14 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center gap-2">
                        <span>Pay with Credit Card</span>
                    </button>
                </div>


                {/* Trust Footer */}
                <div className="mt-4 text-center space-y-4">
                    <div className="flex justify-center items-center gap-4 opacity-50 grayscale">
                        {/* Visa/Mastercard style placeholders or icons can go here if imported */}
                        <div className="flex items-center gap-1 text-gray-500 text-xs">
                            <ShieldCheck size={12} />
                            <span>AES-256 Encryption</span>
                        </div>
                    </div>
                    <p className="text-gray-400 text-[10px]">
                        Payment processed securely by Stripe. Your data is encrypted.
                    </p>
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
            </AnimatePresence>
        </div>
    );
};

export default CheckoutPage;
