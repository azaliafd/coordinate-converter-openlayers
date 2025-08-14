/**
 * Coordinate Conversion Form Component
 * @fileoverview Modal form for coordinate conversion between DMS and DD
 */

import React, { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { DMSForm } from './DMSForm';
import { DDForm } from './DDForm';
import type { ConversionMode, CoordinatePair, DMSInput, DDInput } from '../../types/coordinates';
import { convertDMSToCoordinatePair, convertDDToCoordinatePair } from '../../utils/coordinateConverter';

interface ConversionFormProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Callback when coordinates are added to map */
  onAddToMap: (coordinates: CoordinatePair, label?: string) => void;
}

/**
 * Modal form for coordinate conversion and map integration
 */
export const ConversionForm: React.FC<ConversionFormProps> = ({
  isOpen,
  onClose,
  onAddToMap,
}) => {
  const [mode, setMode] = useState<ConversionMode>('DMS_TO_DD');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles DMS form submission
   */
  const handleDMSSubmit = async (dmsInput: DMSInput, label?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const coordinates = convertDMSToCoordinatePair(dmsInput);
      onAddToMap(coordinates, label);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles DD form submission
   */
  const handleDDSubmit = async (ddInput: DDInput, label?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const coordinates = convertDDToCoordinatePair(ddInput);
      onAddToMap(coordinates, label);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Coordinate Conversion
            </h2>
            <button
              onClick={onClose}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setMode('DMS_TO_DD')}
                className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                  mode === 'DMS_TO_DD'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                DMS to DD
              </button>
              <button
                onClick={() => setMode('DD_TO_DMS')}
                className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                  mode === 'DD_TO_DMS'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                DD to DMS
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="px-6 py-4">
            {error && (
              <div className="mb-4 rounded-md bg-red-50 p-4">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {mode === 'DMS_TO_DD' ? (
              <DMSForm
                onSubmit={handleDMSSubmit}
                isLoading={isLoading}
                onCancel={onClose}
              />
            ) : (
              <DDForm
                onSubmit={handleDDSubmit}
                isLoading={isLoading}
                onCancel={onClose}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};