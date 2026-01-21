import React from 'react';

const CouponCard = ({ className = "", discountLabel = "50%\nOFF" }) => {
    const [topLine, bottomLine] = discountLabel.split('\n');

    return (
        <div className={`w-80 h-80 rounded-2xl bg-gradient-to-br from-yellow-200 to-yellow-500 shadow-[0_0_50px_rgba(255,215,0,0.6)] flex flex-col items-center justify-center border-4 border-white p-4 ${className}`}>
            <span className="text-6xl font-black text-red-600 drop-shadow-md mb-2">{topLine}</span>
            <span className="text-4xl font-black text-red-600 drop-shadow-md mb-4">{bottomLine}</span>
            <span className="text-lg font-bold text-gray-900 uppercase tracking-widest bg-white/30 px-4 py-1 rounded-full">Spin Scrubber</span>
        </div>
    );
};

export default CouponCard;
