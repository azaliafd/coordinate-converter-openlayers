/**
 * Markers Management Hook
 * @fileoverview Custom hook for managing map markers state
 */

import { useState, useCallback } from 'react';
import type { MapMarker, CoordinatePair } from '../types/coordinates';

/**
 * Custom hook for managing map markers
 */
export const useMarkers = () => {
  const [markers, setMarkers] = useState<MapMarker[]>([]);

  /**
   * Adds a new marker to the map
   */
  const addMarker = useCallback((coordinates: CoordinatePair, label?: string) => {
    const newMarker: MapMarker = {
      id: `marker-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      coordinates,
      label,
      timestamp: new Date(),
    };

    setMarkers((prev) => [...prev, newMarker]);
  }, []);

  /**
   * Removes a marker by ID
   */
  const removeMarker = useCallback((id: string) => {
    setMarkers((prev) => prev.filter((marker) => marker.id !== id));
  }, []);

  /**
   * Clears all markers
   */
  const clearMarkers = useCallback(() => {
    setMarkers([]);
  }, []);

  /**
   * Gets marker by ID
   */
  const getMarkerById = useCallback((id: string) => {
    return markers.find((marker) => marker.id === id);
  }, [markers]);

  return {
    markers,
    addMarker,
    removeMarker,
    clearMarkers,
    getMarkerById,
  };
};