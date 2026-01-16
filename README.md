# Dovety - Electric Spin Scrubber Discount Game

An interactive "Mystery Scratch-Off" mobile web experience designed to drive conversions for the Dovety Electric Spin Scrubber. Users are engaged through a hook video, play a scratch-off game to "win" a discount, and are seamlessly transitioned to a high-converting checkout page.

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
This file contains all code, assets, audio, and video inlined (base64) and can be deployed anywhere (ad servers, iframes, etc).
