# 🎯 Little Sorter

A fun, educational sorting game for children aged 4-8. Built with React, TypeScript, Tailwind CSS, and Tone.js for audio feedback. Features a bright, kid-friendly design with progressive difficulty.

![Start Screen](./public/images/ss1.png)

## 🎮 Features

- **Progressive Gameplay**: 50 levels that gradually increase in difficulty
- **5 Categories**: Numbers, Alphabet, Animals, Shapes, and Colors
- **Smart Auto-Fill**: Click cards to automatically place them in order
- **Bidirectional Sorting**: Both ascending (A→Z) and descending (Z→A) challenges
- **Audio Feedback**: Pleasant sounds for correct/wrong answers using Tone.js
- **Light & Cheerful Theme**: Bright colors perfect for kids
- **No Reading Required**: Uses icons and universal symbols
- **Large Touch Targets**: Easy for small fingers to use

## 📸 Screenshots

| Start Screen | Game Play | Level Complete |
|:------------:|:---------:|:--------------:|
| ![Start](./public/images/ss1.png) | ![Game](./public/images/ss2.png) | ![Complete](./public/images/ss3.png) |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
little-sorter/
├── public/                   # Static assets
│   └── images/               # Screenshots
│       ├── ss1.png           # Start screen
│       ├── ss2.png           # Game play
│       └── ss3.png           # Level complete
├── src/
│   ├── components/           # React components
│   │   ├── Card.tsx          # Sorting cards
│   │   ├── ConfettiEffect.tsx # Win celebration
│   │   ├── ProgressiveGame.tsx # Main game logic
│   │   ├── RetroStyles.tsx   # Global styles
│   │   └── StartScreen.tsx   # Start menu
│   ├── hooks/
│   │   ├── useAudio.ts       # Tone.js audio system
│   │   └── useLocalStorage.ts # Progress persistence
│   ├── styles/
│   │   └── index.css         # Tailwind + custom styles
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Design System

### Colors (Light Theme)
| Color | Hex | Usage |
|-------|-----|-------|
| Sky Blue | `#87ceeb` | Background |
| Light Wood | `#d4a574` | Game board |
| Orange | `#ff8c42` | Buttons, titles |
| Green | `#5cb85c` | Success, panels |
| Cream | `#faf8f5` | Cards |
| Dark Brown | `#2d1a0f` | Text |

### Typography
- **Primary**: `Press Start 2P` (pixel font for titles)
- **Secondary**: `VT323` (monospace for body text)
- Large, bold fonts for easy reading

## 🎯 How to Play

1. **Start**: Click the START button on the home screen
2. **Sort**: Look at the instruction (e.g., "SMALL → BIG")
3. **Click Cards**: Click cards to automatically place them in slots
4. **Check**: Click CHECK when all slots are filled
5. **Progress**: Advance through 50 levels with increasing difficulty!

### Game Mechanics

| Level Range | Cards | Category | Direction |
|-------------|-------|----------|-----------|
| 1-2 | 2 | Numbers | Small → Big |
| 3-4 | 3 | Alphabet | Z → A |
| 5-6 | 3 | Animals | Small → Big |
| 7-8 | 4 | Shapes | Big → Small |
| 9-10 | 4 | Colors | Rainbow Order |
| ... | ... | ... | ... |
| 49-50 | 8 | Mixed | Alternating |

## 🔊 Audio System

The game uses Tone.js for Web Audio API synthesis:

| Sound | Description |
|-------|-------------|
| Pickup | Soft pop (C5) |
| Drop | Soft thud (G4) |
| Correct | Happy C-E-G chord |
| Wrong | Low buzz (dissonance) |
| Win | Victory arpeggio |
| Level Start | Gentle notification |

Audio initializes on first user interaction.

## 💾 Progress Storage

Progress is stored in `localStorage` under key `littleSorter_progress`:

```typescript
{
  category: 'numbers',
  unlockedLevels: { numbers: 5, alphabet: 3, ... },
  completedLevels: { 'numbers-1': true, ... },
  highScores: { 'numbers-1': 100, ... }
}
```

## 🎯 Accessibility

- High contrast colors (WCAG AA compliant)
- Reduced motion support via `prefers-reduced-motion`
- Focus indicators for keyboard navigation
- No time pressure (stress-free for children)
- Large touch targets (44px minimum)

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Tone.js | Audio Synthesis |
| canvas-confetti | Win Effects |

## 🧩 Creating Icons

See [`ICON_PROMPT.md`](./ICON_PROMPT.md) for detailed AI image generation prompts to create app icons.

## 📄 License

MIT License - feel free to use for educational purposes!

## 🙏 Acknowledgments

- Icons: Native emoji (universal symbols)
- Fonts: Google Fonts (Press Start 2P, VT323)
- Audio: Generated with Tone.js synthesis

---

Made with ❤️ for little learners everywhere!
