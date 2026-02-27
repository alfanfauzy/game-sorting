import React from 'react';

/**
 * RetroStyles - Light theme with high contrast text
 */
export const RetroStyles: React.FC = () => {
  return (
    <style>{`
      /* Import retro pixel font */
      @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');
      
      /* Retro font families */
      :root {
        --font-pixel: 'Press Start 2P', cursive;
        --font-retro: 'VT323', monospace;
        
        /* Light color palette */
        --light-bg: #faf8f5;
        --light-wood: #d4a574;
        --light-wood-dark: #b8936a;
        --light-sky: #87ceeb;
        --light-sand: #f4e4c1;
        --light-green: #5a8f7b;
        --light-green-dark: #3d6b5b;
        --light-orange: #ff8c42;
        --light-orange-dark: #ff6b35;
        --light-text: #2d1a0f;
        --light-text-light: #5a4a3a;
      }
      
      /* Pixel font utility classes */
      .font-pixel {
        font-family: var(--font-pixel);
      }
      
      .font-retro {
        font-family: var(--font-retro);
      }
      
      /* High contrast text utilities */
      .text-dark {
        color: #2d1a0f;
        text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.3);
      }
      
      .text-dark-bold {
        color: #1a0f08;
        text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.1);
      }
      
      .text-white-contrast {
        color: #ffffff;
        text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.5);
      }
      
      .text-orange-contrast {
        color: #ff6b35;
        text-shadow: 2px 2px 0 #2d1a0f, -1px -1px 0 #2d1a0f;
      }
      
      .text-green-contrast {
        color: #2d5016;
        text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.5);
      }
      
      /* Light backgrounds */
      .bg-light-wood {
        background-color: #d4a574;
        background-image: 
          repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(139, 115, 85, 0.15) 3px, rgba(139, 115, 85, 0.15) 6px),
          repeating-linear-gradient(0deg, transparent, transparent 25px, rgba(139, 115, 85, 0.1) 25px, rgba(139, 115, 85, 0.1) 50px),
          linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.1) 100%);
      }
      
      .bg-light-sky {
        background: linear-gradient(180deg, #87ceeb 0%, #e0f6ff 50%, #c8e6c9 100%);
      }
      
      .bg-light-pastel {
        background-color: #faf8f5;
        background-image: 
          radial-gradient(circle at 15% 20%, rgba(255, 182, 193, 0.4) 0%, transparent 25%),
          radial-gradient(circle at 85% 30%, rgba(173, 216, 230, 0.4) 0%, transparent 25%),
          radial-gradient(circle at 70% 80%, rgba(255, 218, 185, 0.4) 0%, transparent 25%);
      }
      
      /* Retro Panel - Light green */
      .retro-panel {
        background: linear-gradient(180deg, #5a8f7b 0%, #3d6b5b 100%);
        border: 4px solid #2d4a3e;
        box-shadow: 
          inset -3px -3px 0 rgba(0, 0, 0, 0.2),
          inset 3px 3px 0 rgba(255, 255, 255, 0.2),
          4px 4px 0 rgba(0, 0, 0, 0.3);
      }
      
      .retro-panel-light {
        background: linear-gradient(180deg, #f5f5dc 0%, #e8e4d4 100%);
        border: 4px solid #8b7355;
        box-shadow: 
          inset -3px -3px 0 rgba(0, 0, 0, 0.15),
          inset 3px 3px 0 rgba(255, 255, 255, 0.5),
          4px 4px 0 rgba(0, 0, 0, 0.2);
      }
      
      /* Retro Card - Cream color */
      .retro-card {
        background: linear-gradient(135deg, #fffef8 0%, #f5f5dc 100%);
        border: 4px solid #5a4a3a;
        box-shadow: 
          inset -2px -2px 0 rgba(0, 0, 0, 0.1),
          inset 2px 2px 0 rgba(255, 255, 255, 0.8),
          3px 3px 0 rgba(0, 0, 0, 0.2);
      }
      
      /* Retro Buttons - Light theme */
      .retro-btn {
        position: relative;
        font-family: var(--font-pixel);
        text-transform: uppercase;
        letter-spacing: 1px;
        border: 4px solid #3d3d3d;
        box-shadow: 
          inset -3px -3px 0 rgba(0, 0, 0, 0.2),
          inset 3px 3px 0 rgba(255, 255, 255, 0.3),
          3px 3px 0 rgba(0, 0, 0, 0.3);
        transition: all 0.1s;
        font-weight: bold;
      }
      
      .retro-btn:hover {
        transform: translateY(-2px);
        box-shadow: 
          inset -3px -3px 0 rgba(0, 0, 0, 0.2),
          inset 3px 3px 0 rgba(255, 255, 255, 0.3),
          5px 5px 0 rgba(0, 0, 0, 0.3);
      }
      
      .retro-btn:active {
        transform: translateY(1px);
        box-shadow: 
          inset -2px -2px 0 rgba(0, 0, 0, 0.2),
          inset 2px 2px 0 rgba(255, 255, 255, 0.3),
          2px 2px 0 rgba(0, 0, 0, 0.3);
      }
      
      .retro-btn-primary {
        background: linear-gradient(180deg, #ffb347 0%, #ff8c42 100%);
        color: #2d1a0f;
        text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.4);
      }
      
      .retro-btn-secondary {
        background: linear-gradient(180deg, #5cb85c 0%, #449d44 100%);
        color: #ffffff;
        text-shadow: 1px 1px 0 rgba(0, 0, 0, 0.3);
      }
      
      /* Level Buttons */
      .retro-level-btn {
        background: linear-gradient(180deg, #a8d5ba 0%, #7cb87c 100%);
        border: 3px solid #4a7c4e;
        box-shadow: 
          inset -2px -2px 0 rgba(0, 0, 0, 0.15),
          inset 2px 2px 0 rgba(255, 255, 255, 0.3),
          2px 2px 0 rgba(0, 0, 0, 0.2);
      }
      
      .retro-level-btn.completed {
        background: linear-gradient(180deg, #90ee90 0%, #5cb85c 100%);
        border-color: #2d5016;
      }
      
      .retro-level-btn.locked {
        background: linear-gradient(180deg, #d3d3d3 0%, #a9a9a9 100%);
        border-color: #696969;
      }
      
      /* Badge */
      .retro-badge {
        background: linear-gradient(180deg, #ffd700 0%, #ffb700 100%);
        border: 2px solid #8b6914;
        box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
        font-family: var(--font-pixel);
        font-size: 0.6rem;
        color: #2d1a0f;
      }
      
      /* Animations */
      @keyframes retro-float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }
      
      .animate-retro-float {
        animation: retro-float 2s ease-in-out infinite;
      }
      
      @keyframes retro-blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
      }
      
      .animate-retro-blink {
        animation: retro-blink 1s step-end infinite;
      }
      
      @keyframes pixel-pop {
        0% { transform: scale(0); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
      }
      
      .animate-pixel-pop {
        animation: pixel-pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }
      
      /* Responsive */
      @media (max-width: 640px) {
        .font-pixel {
          font-size: 0.65rem;
          line-height: 1.4;
        }
      }
    `}</style>
  );
};

export default RetroStyles;
