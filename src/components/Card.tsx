import React from 'react';
import { GameItem } from '@/types';

interface CardProps {
  item: GameItem;
  isDragging?: boolean;
  isInSlot?: boolean;
  isSelected?: boolean;
  onDragStart?: (e: React.DragEvent | React.TouchEvent) => void;
  onDragEnd?: () => void;
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  item,
  isDragging = false,
  isInSlot = false,
  isSelected = false,
  onDragStart,
  onDragEnd,
  onClick,
  className = '',
}) => {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    onDragStart?.(e);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(e);
  };

  // Determine if this is an emoji or text display
  const isEmoji = /[\u{1F300}-\u{1F9FF}]/u.test(item.display);
  
  return (
    <div
      draggable={!isInSlot}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={`
        relative
        w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24
        flex items-center justify-center
        rounded-xl
        cursor-grab active:cursor-grabbing
        transition-all duration-150 ease-out
        select-none touch-manipulation
        ${isDragging ? 'scale-110 z-50 opacity-90' : 'hover:scale-105 hover:-translate-y-1'}
        ${isInSlot ? 'cursor-pointer' : ''}
        ${isSelected ? 'ring-4 ring-orange-400 ring-offset-2' : ''}
        ${className}
      `}
      style={{
        backgroundColor: item.color || '#fffef8',
        backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)',
        border: '3px solid #5a4a3a',
        boxShadow: isDragging 
          ? '0 10px 25px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.5)' 
          : '0 4px 6px rgba(0,0,0,0.1), inset 0 2px 4px rgba(255,255,255,0.5), 0 1px 0 rgba(255,255,255,0.8)',
        transform: isDragging ? 'scale(1.05) rotate(2deg)' : undefined,
      }}
    >
      {/* Inner highlight */}
      <div 
        className="absolute top-1 left-1 right-1 h-1/3 rounded-lg pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.6) 0%, transparent 100%)' }}
      />
      
      {/* Content */}
      <span 
        className={`
          font-bold select-none pointer-events-none z-10
          ${isEmoji ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl text-gray-800 font-bold'}
        `}
        style={{ 
          lineHeight: 1,
          textShadow: isEmoji 
            ? '1px 1px 2px rgba(0,0,0,0.2)' 
            : 'none'
        }}
      >
        {item.display}
      </span>
      
      {/* Bottom shadow */}
      <div 
        className="absolute bottom-1 left-1 right-1 h-1/4 rounded-lg pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.1) 0%, transparent 100%)' }}
      />
    </div>
  );
};

export default Card;
