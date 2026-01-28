export const logClick = (context, target, playbackSecond = 0) => {
    const message = {
        action: "logInteractionToServer",
        url: "https://bidding.zarli.ai/logging/click",
        interactionData: {
            type: "click",
            timestamp: Math.floor(Date.now() / 1000),
            click_context: context,
            clicked_target: target,
            ad_playback_second: playbackSecond
        }
    };

    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.zarli) {
        window.webkit.messageHandlers.zarli.postMessage(message);
    } else {
        console.log("Mock logClick:", message);
    }
};
