# Monsterball Tallinn Site

A Halloween-themed event website built with modern web technologies.

## Getting Started

### Prerequisites

- Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd monsterball-talinn-site

# Install dependencies
npm i

# Start the development server
npm run dev
```

## Tech Stack

This project is built with:

- Astro
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Design System

### Brand Colors (Hex Codes)

#### Primary Brand Colors:
- **Halloween Orange**: `#FF4500` (`hsl(16, 100%, 50%)`) - Vibrant orange from pumpkin and ghost boots
- **Witch Purple**: `#8B2CF5` (`hsl(268, 91%, 57%)`) - Rich purple from raven and spider illustrations  
- **Monster Green**: `#32CD32` (`hsl(120, 61%, 50%)`) - Bright green from pumpkin stem and spider accents
- **Halloween Pink**: `#F472B6` (`hsl(320, 85%, 70%)`) - For rainbow/inclusive elements
- **Pumpkin Gold**: `#FFD700` (`hsl(51, 100%, 50%)`) - Complements the rainbow gradient in pumpkin's face

#### Background Colors:
- **Deep Background**: `#1A0A2E` (`hsl(267, 64%, 11%)`) - Rich purple-black main background
- **Card Background**: `#14141A` (`hsl(240, 13%, 9%)`) - Slightly lighter for content areas
- **Ghost Cream**: `#F5F5DC` (`hsl(60, 56%, 91%)`) - Warm cream tone for text and foreground

#### Additional Colors:
- **Border/Accent**: `#2A2A35` (`hsl(240, 12%, 19%)`) - Perfect for subtle boundaries
- **Input**: `#14141A` (`hsl(240, 13%, 9%)`) - Matches card background
- **Muted**: `#2A2A35` (`hsl(240, 12%, 19%)`) - For muted elements

### Typography

#### Fonts:
- **Default**: System fonts (sans-serif stack)
- **Spooky Headers**: Creepster (Google Font)
- **Halloween Headers**: Griffy (Google Font)

### Special Effects:
- **Orange Glow**: Box shadow with Halloween Orange (`#FF4500`)
- **Purple Glow**: Box shadow with Witch Purple (`#8B2CF5`)  
- **Green Glow**: Box shadow with Monster Green (`#32CD32`)

### Visual Assets:
- **Floating Elements**: PNG images (Pumpkin-sm.png, Ghost-sm.png, Raven-sm.png, Spider-sm.png) with `animate-float-spooky` and `animate-bounce-halloween` animations
