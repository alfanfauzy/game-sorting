# 🎯 Little Sorter

A fun, educational drag-and-drop sorting game for children aged 4-8. Built with React, TypeScript, Tailwind CSS, and Tone.js for audio feedback.

![Game Preview](https://placehold.co/800x400/3d4550/f4a261?text=Little+Sorter+Preview)

## 🎮 Features

- **5 Categories**: Numbers, Alphabet, Animals, Colors, and Shapes
- **50 Levels**: 10 levels per category with progressive difficulty
- **Drag & Drop**: Intuitive touch and mouse interactions
- **Audio Feedback**: Pleasant sounds for correct/wrong answers using Tone.js
- **Progress Tracking**: Local storage saves unlocked levels and high scores
- **Child-Friendly Design**: Large touch targets, high contrast, bouncy animations
- **No Reading Required**: Uses icons and universal symbols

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
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── BackButton.tsx
│   │   ├── Card.tsx           # Draggable game items
│   │   ├── ConfettiEffect.tsx # Win celebration
│   │   ├── GameBoard.tsx      # Main gameplay screen
│   │   ├── LevelSelect.tsx    # Level selection grid
│   │   ├── LockModal.tsx      # Premium level modal
│   │   ├── MainMenu.tsx       # Category selection
│   │   └── Slot.tsx           # Drop targets
│   ├── data/
│   │   └── levels.ts          # All 50 levels data
│   ├── hooks/
│   │   ├── useAudio.ts        # Tone.js audio system
│   │   └── useLocalStorage.ts # Progress persistence
│   ├── styles/
│   │   └── index.css          # Tailwind + custom styles
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── App.tsx                # Main app component
│   └── main.tsx               # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Design System

### Colors
- **Background**: `#3d4550` (Dark slate gray)
- **Primary/Title**: `#f4a261` (Orange)
- **Success**: `#2a9d8f` (Mint green)
- **Error**: `#e76f51` (Soft red)
- **Card Background**: `#f8f9fa` (Light gray)

### Typography
- Minimum text size: `text-2xl` for readability
- Emoji-based icons for universal understanding
- Large, bold fonts for headings

### Spacing
- Generous padding for small fingers
- 44px minimum touch targets
- 16px border radius for cards

## 🧩 Adding New Levels

### Step 1: Define the Level Data

Edit `src/data/levels.ts`:

```typescript
// Add to existing category or create new
function generateNewCategoryLevels(): Level[] {
  const levels: Level[] = [];
  
  for (let i = 1; i <= 10; i++) {
    levels.push({
      id: i,
      category: 'newcategory',
      name: `Level ${i}`,
      instruction: 'Sort: Biggest → Smallest',
      instructionIcon: '⬇️',
      items: [
        { id: 'item-1', value: 'A', display: '🍎', sortValue: 1 },
        { id: 'item-2', value: 'B', display: '🍌', sortValue: 2 },
        // ... more items
      ],
      direction: 'asc', // 'asc' | 'desc' | 'size-asc' | 'size-desc' | 'spectrum' | 'sides-asc' | 'sides-desc'
      slotsCount: 4,
      isLocked: i > 7, // Premium levels
    });
  }
  
  return levels;
}
```

### Step 2: Add Category Definition

```typescript
export const categories: Category[] = [
  // ... existing categories
  {
    id: 'newcategory',
    name: 'New Category',
    icon: '🆕',
    color: '#ff6b6b',
    description: 'Description of your category',
    levelsCount: 10,
  },
];
```

### Step 3: Register Levels

```typescript
export const allLevels: Record<string, Level[]> = {
  // ... existing categories
  newcategory: generateNewCategoryLevels(),
};
```

### Sort Direction Options

| Direction | Description |
|-----------|-------------|
| `asc` | Ascending order (A→Z, 1→10) |
| `desc` | Descending order (Z→A, 10→1) |
| `size-asc` | Smallest to largest (animals) |
| `size-desc` | Largest to smallest (animals) |
| `spectrum` | Rainbow color order |
| `sides-asc` | Fewest to most sides (shapes) |
| `sides-desc` | Most to fewest sides (shapes) |

## 🔊 Audio System

The game uses Tone.js for Web Audio API synthesis. Sounds include:

- **Pickup**: Soft pop (C5)
- **Drop**: Soft thud (G4)
- **Correct**: Happy C-E-G chord
- **Wrong**: Low buzz (C3+F#3 dissonance)
- **Win**: Victory arpeggio
- **Level Start**: Gentle notification

Audio initializes on first user interaction to comply with browser autoplay policies.

## 💾 Progress Storage

Progress is stored in `localStorage` under key `littleSorter_progress`:

```typescript
{
  category: 'animals',
  unlockedLevels: {
    numbers: 5,
    alphabet: 3,
    animals: 7,
    colors: 2,
    shapes: 4,
  },
  completedLevels: {
    'numbers-1': true,
    'numbers-2': true,
    // ...
  },
  highScores: {
    'numbers-1': 100,
    'numbers-2': 100,
    // ...
  }
}
```

To reset progress, clear localStorage or use the debug method.

## 🔒 Monetization

Levels 8-10 in each category are marked as premium with:
- Lock icon (🔒)
- Crown indicator (👑)
- Modal prompt when clicked
- Placeholder `console.log` for purchase flow

To implement actual purchase:
1. Replace `console.log` in `LockModal.tsx`
2. Add your payment provider integration
3. Update `isLevelUnlocked` logic in `useLocalStorage.ts`

## 📱 Responsive Design

Optimized for:
- **Tablets** (iPad): Touch-friendly with larger hit areas
- **Desktop**: Mouse drag with hover states
- **Landscape**: Best gameplay experience

Breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎯 Accessibility

- High contrast colors (WCAG AA compliant)
- Reduced motion support via `prefers-reduced-motion`
- Focus indicators for keyboard navigation
- No time pressure (stress-free for young children)
- Large touch targets (44px minimum)

## 🛠️ Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Audio**: Tone.js
- **Effects**: canvas-confetti
- **Utilities**: clsx, tailwind-merge

## 📄 License

MIT License - feel free to use for educational purposes!

## 🙏 Acknowledgments

- Icons: Native emoji (universal symbols)
- Color palette: Inspired by [Coolors](https://coolors.co)
- Audio: Generated with Tone.js synthesis

---

Made with ❤️ for little learners everywhere!
