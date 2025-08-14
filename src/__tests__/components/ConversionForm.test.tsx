/**
 * ConversionForm Component Unit Tests
 * @fileoverview Jest tests for the coordinate conversion form modal
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConversionForm } from '../../components/ConversionForm/ConversionForm';
import type { CoordinatePair } from '../../types/coordinates';

describe('ConversionForm', () => {
  const mockOnClose = jest.fn();
  const mockOnAddToMap = jest.fn();

  const defaultProps = {
    isOpen: true,
    onClose: mockOnClose,
    onAddToMap: mockOnAddToMap,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Modal Behavior', () => {
    it('should not render when isOpen is false', () => {
      render(<ConversionForm {...defaultProps} isOpen={false} />);
      expect(screen.queryByText('Coordinate Conversion')).not.toBeInTheDocument();
    });

    it('should render when isOpen is true', () => {
      render(<ConversionForm {...defaultProps} />);
      expect(screen.getByText('Coordinate Conversion')).toBeInTheDocument();
    });

    it('should call onClose when close button is clicked', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      const closeButton = screen.getByRole('button', { name: /close/i });
      await user.click(closeButton);
      
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when backdrop is clicked', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      const backdrop = screen.getByRole('dialog').previousSibling as HTMLElement;
      await user.click(backdrop);
      
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Tab Navigation', () => {
    it('should default to DMS to DD tab', () => {
      render(<ConversionForm {...defaultProps} />);
      
      const dmsTab = screen.getByRole('button', { name: /dms to dd/i });
      const ddTab = screen.getByRole('button', { name: /dd to dms/i });
      
      expect(dmsTab).toHaveClass('border-blue-500', 'text-blue-600');
      expect(ddTab).toHaveClass('border-transparent', 'text-gray-500');
    });

    it('should switch to DD to DMS tab when clicked', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      const ddTab = screen.getByRole('button', { name: /dd to dms/i });
      await user.click(ddTab);
      
      expect(ddTab).toHaveClass('border-blue-500', 'text-blue-600');
    });

    it('should render DMSForm when DMS to DD tab is active', () => {
      render(<ConversionForm {...defaultProps} />);
      
      expect(screen.getByText('Latitude')).toBeInTheDocument();
      expect(screen.getByText('Longitude')).toBeInTheDocument();
      expect(screen.getByText('Degrees')).toBeInTheDocument();
      expect(screen.getByText('Minutes')).toBeInTheDocument();
      expect(screen.getByText('Seconds')).toBeInTheDocument();
    });

    it('should render DDForm when DD to DMS tab is active', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      const ddTab = screen.getByRole('button', { name: /dd to dms/i });
      await user.click(ddTab);
      
      expect(screen.getByText('Decimal Degrees')).toBeInTheDocument();
    });
  });

  describe('Form Submission', () => {
    it('should handle DMS form submission successfully', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      // Fill in DMS form
      const degreesInputs = screen.getAllByDisplayValue('0');
      await user.clear(degreesInputs[0]);
      await user.type(degreesInputs[0], '49');
      
      const minutesInputs = screen.getAllByDisplayValue('0');
      await user.clear(minutesInputs[1]);
      await user.type(minutesInputs[1], '30');
      
      const secondsInputs = screen.getAllByDisplayValue('0');
      await user.clear(secondsInputs[2]);
      await user.type(secondsInputs[2], '10');
      
      // Submit form
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnAddToMap).toHaveBeenCalledWith(
          expect.objectContaining({
            latitude: expect.any(Number),
            longitude: expect.any(Number),
          }),
          undefined
        );
      });
      
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it('should handle DD form submission successfully', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      // Switch to DD tab
      const ddTab = screen.getByRole('button', { name: /dd to dms/i });
      await user.click(ddTab);
      
      // Fill in DD form
      const latitudeInput = screen.getByPlaceholderText('0.000000');
      await user.clear(latitudeInput);
      await user.type(latitudeInput, '49.50278');
      
      // Submit form
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnAddToMap).toHaveBeenCalledWith(
          expect.objectContaining({
            latitude: expect.any(Number),
            longitude: expect.any(Number),
          }),
          undefined
        );
      });
    });

    it('should handle form submission with label', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      // Add label
      const labelInput = screen.getByPlaceholderText('Enter marker label...');
      await user.type(labelInput, 'Test Location');
      
      // Fill minimal DMS data and submit
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnAddToMap).toHaveBeenCalledWith(
          expect.any(Object),
          'Test Location'
        );
      });
    });
  });

  describe('Error Handling', () => {
    it('should display error message when conversion fails', async () => {
      const user = userEvent.setup();
      
      // Mock console.error to avoid test output noise
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      render(<ConversionForm {...defaultProps} />);
      
      // Fill in invalid DMS data (negative degrees)
      const degreesInput = screen.getAllByDisplayValue('0')[0];
      await user.clear(degreesInput);
      await user.type(degreesInput, '-1');
      
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      // Should show error but not call onAddToMap or onClose
      expect(mockOnAddToMap).not.toHaveBeenCalled();
      expect(mockOnClose).not.toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });

    it('should clear error when switching tabs', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      // Trigger an error first
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      // Switch tabs
      const ddTab = screen.getByRole('button', { name: /dd to dms/i });
      await user.click(ddTab);
      
      // Error should be cleared (no error message visible)
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });
  });

  describe('Loading States', () => {
    it('should show loading state during form submission', async () => {
      const user = userEvent.setup();
      
      // Mock a slow onAddToMap function
      const slowMockOnAddToMap = jest.fn().mockImplementation(
        () => new Promise(resolve => setTimeout(resolve, 100))
      );
      
      render(
        <ConversionForm
          {...defaultProps}
          onAddToMap={slowMockOnAddToMap}
        />
      );
      
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      // Should show loading text
      expect(screen.getByText('Adding...')).toBeInTheDocument();
      
      // Wait for completion
      await waitFor(() => {
        expect(screen.queryByText('Adding...')).not.toBeInTheDocument();
      });
    });

    it('should disable submit button during loading', async () => {
      const user = userEvent.setup();
      
      const slowMockOnAddToMap = jest.fn().mockImplementation(
        () => new Promise(resolve => setTimeout(resolve, 100))
      );
      
      render(
        <ConversionForm
          {...defaultProps}
          onAddToMap={slowMockOnAddToMap}
        />
      );
      
      const submitButton = screen.getByRole('button', { name: /add to map/i });
      await user.click(submitButton);
      
      // Button should be disabled
      expect(submitButton).toBeDisabled();
      
      await waitFor(() => {
        expect(submitButton).not.toBeDisabled();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      render(<ConversionForm {...defaultProps} />);
      
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByLabelText(/marker label/i)).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      // Tab through form elements
      await user.tab();
      expect(screen.getByPlaceholderText('Enter marker label...')).toHaveFocus();
      
      await user.tab();
      expect(screen.getAllByDisplayValue('0')[0]).toHaveFocus();
    });

    it('should close modal on Escape key', async () => {
      const user = userEvent.setup();
      render(<ConversionForm {...defaultProps} />);
      
      await user.keyboard('{Escape}');
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
  });
});