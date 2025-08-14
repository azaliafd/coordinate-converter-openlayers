/**
 * DMS (Degrees, Minutes, Seconds) Form Component
 * @fileoverview Form for inputting coordinates in DMS format
 */

import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { DMSInput, DMSCoordinate } from '../../types/coordinates';
import { formatDD, dmsToDD } from '../../utils/coordinateConverter';

interface DMSFormProps {
  /** Callback when form is submitted */
  onSubmit: (dmsInput: DMSInput, label?: string) => void;
  /** Whether form is in loading state */
  isLoading?: boolean;
  /** Callback when form is cancelled */
  onCancel: () => void;
}

/**
 * Form component for DMS coordinate input
 */
export const DMSForm: React.FC<DMSFormProps> = ({
  onSubmit,
  isLoading = false,
  onCancel,
}) => {
  const [latitude, setLatitude] = useState<DMSCoordinate>({
    degrees: 0,
    minutes: 0,
    seconds: 0,
    direction: 'N',
  });

  const [longitude, setLongitude] = useState<DMSCoordinate>({
    degrees: 0,
    minutes: 0,
    seconds: 0,
    direction: 'E',
  });

  const [label, setLabel] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  /**
   * Handles form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ latitude, longitude }, label || undefined);
  };

  /**
   * Generates preview of converted coordinates
   */
  const getPreview = () => {
    try {
      const latDD = dmsToDD(latitude);
      const lonDD = dmsToDD(longitude);
      return {
        latitude: formatDD(latDD, latDD >= 0 ? 'N' : 'S'),
        longitude: formatDD(lonDD, lonDD >= 0 ? 'E' : 'W'),
      };
    } catch {
      return null;
    }
  };

  const preview = getPreview();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Label Input */}
      <div>
        <label htmlFor="label" className="block text-sm font-medium text-gray-700 mb-2">
          Marker Label (Optional)
        </label>
        <input
          type="text"
          id="label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="Enter marker label..."
        />
      </div>

      {/* Latitude Input */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900">Latitude</h3>
        <div className="grid grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Degrees
            </label>
            <input
              type="number"
              min="0"
              max="90"
              value={latitude.degrees}
              onChange={(e) => setLatitude({ ...latitude, degrees: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Minutes
            </label>
            <input
              type="number"
              min="0"
              max="59"
              value={latitude.minutes}
              onChange={(e) => setLatitude({ ...latitude, minutes: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Seconds
            </label>
            <input
              type="number"
              min="0"
              max="59.999"
              step="0.001"
              value={latitude.seconds}
              onChange={(e) => setLatitude({ ...latitude, seconds: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Direction
            </label>
            <select
              value={latitude.direction}
              onChange={(e) => setLatitude({ ...latitude, direction: e.target.value as 'N' | 'S' })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="N">N</option>
              <option value="S">S</option>
            </select>
          </div>
        </div>
      </div>

      {/* Longitude Input */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900">Longitude</h3>
        <div className="grid grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Degrees
            </label>
            <input
              type="number"
              min="0"
              max="180"
              value={longitude.degrees}
              onChange={(e) => setLongitude({ ...longitude, degrees: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Minutes
            </label>
            <input
              type="number"
              min="0"
              max="59"
              value={longitude.minutes}
              onChange={(e) => setLongitude({ ...longitude, minutes: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Seconds
            </label>
            <input
              type="number"
              min="0"
              max="59.999"
              step="0.001"
              value={longitude.seconds}
              onChange={(e) => setLongitude({ ...longitude, seconds: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Direction
            </label>
            <select
              value={longitude.direction}
              onChange={(e) => setLongitude({ ...longitude, direction: e.target.value as 'E' | 'W' })}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="E">E</option>
              <option value="W">W</option>
            </select>
          </div>
        </div>
      </div>

      {/* Preview Toggle */}
      <button
        type="button"
        onClick={() => setShowPreview(!showPreview)}
        className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
      >
        {showPreview ? 'Hide' : 'Show'} DD Preview
      </button>

      {/* Preview */}
      {showPreview && preview && (
        <div className="bg-gray-50 p-4 rounded-md">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Decimal Degrees Preview:</h4>
          <p className="text-sm text-gray-600">Latitude: {preview.latitude}</p>
          <p className="text-sm text-gray-600">Longitude: {preview.longitude}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <MapPin size={16} />
          {isLoading ? 'Adding...' : 'Add to Map'}
        </button>
      </div>
    </form>
  );
};