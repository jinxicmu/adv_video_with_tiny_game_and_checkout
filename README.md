# Dovety - Electric Spin Scrubber Discount Game

An interactive "Mystery Scratch-Off" mobile web experience designed to drive conversions for the Dovety Electric Spin Scrubber. Users are engaged through a hook video, play a scratch-off game to "win" a discount, and are seamlessly transitioned to a high-converting checkout page.

## Native SDK Integration
To enable native haptics on iOS, the hosting SDK must inject a Script Message Handler named `hapticFeedback`.

**Swift Implementation (WKWebView):**
```swift
// In your WebView Configuration
let contentController = WKUserContentController()
contentController.add(self, name: "hapticFeedback")
configuration.userContentController = contentController

// Handle the message
func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
    if message.name == "hapticFeedback", let body = message.body as? [String: Any] {
        // Trigger UIImpactFeedbackGenerator based on body['style']
        let style: UIImpactFeedbackGenerator.FeedbackStyle = (body["style"] as? String == "heavy") ? .heavy : .medium
        let generator = UIImpactFeedbackGenerator(style: style)
        generator.impactOccurred()
    }
}
```

### Known Limitations
- **iOS Haptics**: The `navigator.vibrate` API is blocking on iOS Safari by Apple. Haptic feedback will only function on Android devices or compatible desktop browsers.
- **Audio Autoplay**: Browsers may block audio until the user interacts with the page (tap/click). The app handles this with "Tap to Unmute" overlays.

## Features

- **Hook Video Intro**: Auto-playing vertical video entry point to grab attention.
- **Interactive Scratch Card**: Realistic "lottery ticket" scratch-off effect using HTML5 Canvas.
- **Gamified Rewards**: 10-second urgency timer and guaranteed "50% OFF" win.
- **Premium Checkout**:
  - Interactive product image carousel (swipe/slide).
  - Integrated trust signals, social proof, and Apple Pay UI.
  - Local policy modal viewer (bypassing external iframe restrictions).

## Tech Stack

- **Framework**: React + Vite
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone git@github.com:zarli-ai/game_mystery_scratch_off.git

# Navigate to directory
cd game_mystery_scratch_off

# Install dependencies
npm install
```

### Running Locally (Watch Mode)

```bash
# Start development server & Auto-Build
npm run dev
```
- Access the app at `http://localhost:5173`
- The `dist/index.html` single-file build will be **automatically regenerated** on every file save.

### Building for Production

```bash
# Create optimized production build
npm run build
```
The output will be a **Single-File HTML** at `dist/index.html`. 

### Packaging for Delivery

To package the game along with the interactive ad store into a verifiable ZIP file:

```bash
# Run the packaging script
./scripts/package_ad.sh
```

This will:
1. Build the `interactive-ad-store`.
2. Build the `game_mystery_scratch_off`.
3. Bundle the store inside the game's `dist/interactive_ad_store`.
4. Create `game_mystery_scratch_off.zip` containing the full distribution.

The output ZIP is located at `game_mystery_scratch_off.zip`.
