/**
 * Main Application Component
 * @fileoverview Root component orchestrating the coordinate conversion application
 */

import React, { useState } from 'react';
import { MapContainer } from './components/Map/MapContainer';
import { ConversionForm } from './components/ConversionForm/ConversionForm';
import { FloatingActionButton } from './components/FloatingActionButton/FloatingActionButton';
import { MarkerList } from './components/MarkerList/MarkerList';
import { useMarkers } from './hooks/useMarkers';
import type { CoordinatePair } from './types/coordinates';

/**
 * Main application component
 * Coordinates the map, conversion form, and marker management
 */
function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { markers, addMarker, removeMarker } = useMarkers();

  /**
   * Handles adding coordinates to the map
   */
  const handleAddToMap = (coordinates: CoordinatePair, label?: string) => {
    addMarker(coordinates, label);
    setIsFormOpen(false);
  };

  /**
   * Handles map click events (optional feature for future enhancement)
   */
  const handleMapClick = (coordinates: CoordinatePair) => {
    // Optional: Auto-open form with clicked coordinates
    console.log('Map clicked at:', coordinates);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GC</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Coordinate Converter
                </h1>
                <p className="text-sm text-gray-600">
                  Convert between DMS and DD coordinate formats
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              OpenLayers Integration
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Interactive Map
                </h2>
                <p className="text-sm text-gray-600">
                  Use the floating button to add coordinates, or view existing markers on the map.
                </p>
              </div>
              
              <MapContainer
                markers={markers}
                onMapClick={handleMapClick}
                className="h-96 md:h-[500px] lg:h-[600px]"
              />
              
              {/* Map Stats */}
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <span>
                  {markers.length} marker{markers.length !== 1 ? 's' : ''} displayed
                </span>
                <span>
                  Click the + button to add coordinates
                </span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <MarkerList
              markers={markers}
              onRemoveMarker={removeMarker}
            />
            
            {/* Instructions Card */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">
                How to Use
              </h3>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Click the floating + button</li>
                <li>• Choose DMS to DD or DD to DMS</li>
                <li>• Enter your coordinates</li>
                <li>• Click "Add to Map"</li>
                <li>• View markers in the sidebar</li>
              </ul>
            </div>

            {/* Format Examples */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Format Examples
              </h3>
              <div className="text-xs text-gray-600 space-y-2">
                <div>
                  <span className="font-medium">DMS:</span>
                  <br />49°30'10" N, 123°30'20" W
                </div>
                <div>
                  <span className="font-medium">DD:</span>
                  <br />49.50278° N, 123.50556° W
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <FloatingActionButton
        onClick={() => setIsFormOpen(true)}
      />

      {/* Conversion Form Modal */}
      <ConversionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onAddToMap={handleAddToMap}
      />
    </div>
  );
}

export default App;