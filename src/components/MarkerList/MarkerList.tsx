/**
 * Marker List Component
 * @fileoverview Sidebar component displaying all map markers
 */

import React from 'react';
import { MapPin, Trash2 } from 'lucide-react';
import type { MapMarker } from '../../types/coordinates';
import { formatDD } from '../../utils/coordinateConverter';

interface MarkerListProps {
  /** Array of markers */
  markers: MapMarker[];
  /** Callback to remove a marker */
  onRemoveMarker: (id: string) => void;
  /** Custom CSS classes */
  className?: string;
}

/**
 * Sidebar component for displaying and managing markers
 */
export const MarkerList: React.FC<MarkerListProps> = ({
  markers,
  onRemoveMarker,
  className = '',
}) => {
  if (markers.length === 0) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin size={20} />
          Markers
        </h3>
        <p className="text-gray-500 text-sm">No markers added yet. Use the floating button to add coordinates.</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <MapPin size={20} />
        Markers ({markers.length})
      </h3>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {markers.map((marker) => (
          <div
            key={marker.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {marker.label && (
                  <h4 className="font-medium text-gray-900 mb-1">{marker.label}</h4>
                )}
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <span className="font-medium">Lat:</span>{' '}
                    {formatDD(marker.coordinates.latitude, marker.coordinates.latitude >= 0 ? 'N' : 'S')}
                  </p>
                  <p>
                    <span className="font-medium">Lon:</span>{' '}
                    {formatDD(marker.coordinates.longitude, marker.coordinates.longitude >= 0 ? 'E' : 'W')}
                  </p>
                  <p className="text-xs text-gray-500">
                    {marker.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => onRemoveMarker(marker.id)}
                className="ml-2 p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                aria-label="Remove marker"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};