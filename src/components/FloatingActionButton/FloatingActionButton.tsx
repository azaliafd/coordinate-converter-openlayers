/**
 * Floating Action Button Component
 * @fileoverview FAB for triggering coordinate conversion modal
 */

import React from 'react';
import { MapPin } from 'lucide-react';

interface FloatingActionButtonProps {
  /** Callback when button is clicked */
  onClick: () => void;
  /** Custom CSS classes */
  className?: string;
}

/**
 * Floating action button for coordinate conversion
 */
export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        fixed bottom-6 right-6 z-40
        w-14 h-14
        bg-blue-600 hover:bg-blue-700
        text-white
        rounded-full
        shadow-lg hover:shadow-xl
        flex items-center justify-center
        transition-all duration-200
        transform hover:scale-105
        focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50
        ${className}
      `}
      aria-label="Open coordinate conversion form"
    >
      <MapPin size={24} />
    </button>
  );
};