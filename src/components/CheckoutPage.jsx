import React, { useEffect } from 'react';
import { Lock } from 'lucide-react';

const CheckoutPage = ({ timeElapsed, wonPrize }) => {
    useEffect(() => {
        // Redirect to the hosted checkout page
        const couponParam = wonPrize ? `&coupon=${wonPrize.value}` : '';
        window.location.href = `https://bidding.zarli.ai/checkout?t=${timeElapsed || 0}${couponParam}`;
    }, [timeElapsed, wonPrize]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center max-w-sm w-full">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-4 text-white">
                    <Lock size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Secure Checkout</h2>
                <p className="text-gray-500 text-sm text-center mb-6">
                    Redirecting you to our secure payment gateway...
                </p>
                <div className="w-6 h-6 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
            </div>
        </div>
    );
};

export default CheckoutPage;
