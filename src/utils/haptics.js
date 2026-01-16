/**
 * Haptic Feedback Utility
 * 
 * Cross-platform haptic feedback handler.
 * 1. Android/Web: Uses navigator.vibrate()
 * 2. iOS (WebView): Sends message to native bridge via window.webkit.messageHandlers
 */

const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

export const triggerHaptic = (pattern = 10) => {
    // 1. Try Standard Web API (Android / Desktop)
    if (canVibrate) {
        try {
            navigator.vibrate(pattern);
        } catch (e) {
            // Ignore errors (some browsers restrict this)
        }
    }

    // 2. Try iOS Native Bridge (Zarli SDK / WebView)
    // We assume a handler named 'hapticFeedback' or 'zarliSDK' exists
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.hapticFeedback) {
        try {
            window.webkit.messageHandlers.hapticFeedback.postMessage({
                type: 'vibrate',
                pattern: pattern,
                style: typeof pattern === 'number' && pattern > 20 ? 'heavy' : 'light' // Simple mapping
            });
        } catch (e) {
            console.warn("Native haptic bridge failed:", e);
        }
    }
};

// Patterns
export const HAPTIC_PATTERNS = {
    SCRATCH: 8,          // Extremely short tick
    REVEAL: 20,          // Small bump
    WIN_PULSE: [50, 50, 50, 50, 200], // Rhythmic beat
    SUCCESS: 50          // Solid bump
};
