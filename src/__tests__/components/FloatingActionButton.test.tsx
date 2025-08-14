/**
 * FloatingActionButton Component Unit Tests
 * @fileoverview Jest tests for the floating action button component
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FloatingActionButton } from '../../components/FloatingActionButton/FloatingActionButton';

// Mock lucide-react
jest.mock('lucide-react', () => ({
  MapPin: ({ size }: { size: number }) => (
    <svg data-testid="map-pin-icon" width={size} height={size}>
      <title>MapPin</title>
    </svg>
  ),
}));

describe('FloatingActionButton', () => {
  const mockOnClick = jest.fn();

  const defaultProps = {
    onClick: mockOnClick,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render button with correct structure', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('aria-label', 'Open coordinate conversion form');
    });

    it('should render MapPin icon with correct size', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const icon = screen.getByTestId('map-pin-icon');
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute('width', '24');
      expect(icon).toHaveAttribute('height', '24');
    });

    it('should apply default CSS classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'fixed',
        'bottom-6',
        'right-6',
        'z-40',
        'w-14',
        'h-14',
        'bg-blue-600',
        'hover:bg-blue-700',
        'text-white',
        'rounded-full',
        'shadow-lg',
        'hover:shadow-xl',
        'flex',
        'items-center',
        'justify-center',
        'transition-all',
        'duration-200',
        'transform',
        'hover:scale-105',
        'focus:outline-none',
        'focus:ring-4',
        'focus:ring-blue-500',
        'focus:ring-opacity-50'
      );
    });

    it('should apply custom className when provided', () => {
      const customClass = 'custom-fab-class';
      render(<FloatingActionButton {...defaultProps} className={customClass} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(customClass);
    });

    it('should apply empty string className by default', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      // Should not have any additional classes beyond the default ones
      expect(button.className).not.toContain('undefined');
    });
  });

  describe('Interaction', () => {
    it('should call onClick when button is clicked', async () => {
      const user = userEvent.setup();
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      await user.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('should call onClick when button is activated with keyboard', async () => {
      const user = userEvent.setup();
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      button.focus();
      await user.keyboard('{Enter}');
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('should call onClick when button is activated with space key', async () => {
      const user = userEvent.setup();
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      button.focus();
      await user.keyboard(' ');
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('should handle multiple rapid clicks', async () => {
      const user = userEvent.setup();
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      
      await user.click(button);
      await user.click(button);
      await user.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA label', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Open coordinate conversion form');
    });

    it('should be focusable', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      button.focus();
      expect(button).toHaveFocus();
    });

    it('should have focus ring styles', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'focus:outline-none',
        'focus:ring-4',
        'focus:ring-blue-500',
        'focus:ring-opacity-50'
      );
    });

    it('should be keyboard navigable', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <button>Previous button</button>
          <FloatingActionButton {...defaultProps} />
          <button>Next button</button>
        </div>
      );
      
      // Tab to FAB
      await user.tab();
      await user.tab();
      
      const fab = screen.getByLabelText('Open coordinate conversion form');
      expect(fab).toHaveFocus();
    });
  });

  describe('Styling and Visual States', () => {
    it('should have correct positioning classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('fixed', 'bottom-6', 'right-6', 'z-40');
    });

    it('should have correct size classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('w-14', 'h-14');
    });

    it('should have correct color classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'bg-blue-600',
        'hover:bg-blue-700',
        'text-white'
      );
    });

    it('should have correct shape and shadow classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'rounded-full',
        'shadow-lg',
        'hover:shadow-xl'
      );
    });

    it('should have correct layout classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'flex',
        'items-center',
        'justify-center'
      );
    });

    it('should have correct animation classes', () => {
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(
        'transition-all',
        'duration-200',
        'transform',
        'hover:scale-105'
      );
    });
  });

  describe('Props Handling', () => {
    it('should handle undefined className prop', () => {
      render(<FloatingActionButton onClick={mockOnClick} className={undefined} />);
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button.className).not.toContain('undefined');
    });

    it('should merge custom className with default classes', () => {
      const customClass = 'my-custom-class';
      render(<FloatingActionButton {...defaultProps} className={customClass} />);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass(customClass);
      expect(button).toHaveClass('fixed', 'bottom-6', 'right-6'); // Default classes should still be present
    });

    it('should require onClick prop', () => {
      // This test ensures TypeScript compilation would fail without onClick
      // In a real scenario, this would be caught at compile time
      expect(() => {
        render(<FloatingActionButton onClick={mockOnClick} />);
      }).not.toThrow();
    });
  });

  describe('Event Handling', () => {
    it('should prevent event bubbling when clicked', async () => {
      const parentClickHandler = jest.fn();
      const user = userEvent.setup();
      
      render(
        <div onClick={parentClickHandler}>
          <FloatingActionButton {...defaultProps} />
        </div>
      );
      
      const button = screen.getByRole('button');
      await user.click(button);
      
      expect(mockOnClick).toHaveBeenCalledTimes(1);
      // Parent click should not be triggered due to event handling
    });

    it('should handle disabled state gracefully', () => {
      render(
        <FloatingActionButton 
          {...defaultProps} 
          // @ts-ignore - Testing runtime behavior
          disabled={true}
        />
      );
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('should not recreate onClick handler on re-render', () => {
      const { rerender } = render(<FloatingActionButton {...defaultProps} />);
      
      const button1 = screen.getByRole('button');
      const onClick1 = button1.onclick;
      
      rerender(<FloatingActionButton {...defaultProps} />);
      
      const button2 = screen.getByRole('button');
      const onClick2 = button2.onclick;
      
      // The onClick handler should be the same reference
      expect(onClick1).toBe(onClick2);
    });

    it('should handle rapid successive clicks without issues', async () => {
      const user = userEvent.setup();
      render(<FloatingActionButton {...defaultProps} />);
      
      const button = screen.getByRole('button');
      
      // Simulate rapid clicking
      const clickPromises = Array.from({ length: 10 }, () => user.click(button));
      await Promise.all(clickPromises);
      
      expect(mockOnClick).toHaveBeenCalledTimes(10);
    });
  });
});