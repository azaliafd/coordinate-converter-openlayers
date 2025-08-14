/**
 * useMarkers Hook Unit Tests
 * @fileoverview Jest tests for markers management hook
 */

import { renderHook, act } from '@testing-library/react';
import { useMarkers } from '../hooks/useMarkers';
import type { CoordinatePair } from '../types/coordinates';

describe('useMarkers', () => {
  it('should initialize with empty markers array', () => {
    const { result } = renderHook(() => useMarkers());
    expect(result.current.markers).toEqual([]);
  });

  it('should add a marker correctly', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };
    const label = 'Test Marker';

    act(() => {
      result.current.addMarker(coordinates, label);
    });

    expect(result.current.markers).toHaveLength(1);
    expect(result.current.markers[0].coordinates).toEqual(coordinates);
    expect(result.current.markers[0].label).toBe(label);
    expect(result.current.markers[0].id).toBeDefined();
    expect(result.current.markers[0].timestamp).toBeInstanceOf(Date);
  });

  it('should add a marker without label', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };

    act(() => {
      result.current.addMarker(coordinates);
    });

    expect(result.current.markers).toHaveLength(1);
    expect(result.current.markers[0].label).toBeUndefined();
  });

  it('should remove a marker by ID', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };

    act(() => {
      result.current.addMarker(coordinates, 'Marker 1');
      result.current.addMarker(coordinates, 'Marker 2');
    });

    const markerIdToRemove = result.current.markers[0].id;

    act(() => {
      result.current.removeMarker(markerIdToRemove);
    });

    expect(result.current.markers).toHaveLength(1);
    expect(result.current.markers[0].label).toBe('Marker 2');
  });

  it('should clear all markers', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };

    act(() => {
      result.current.addMarker(coordinates, 'Marker 1');
      result.current.addMarker(coordinates, 'Marker 2');
    });

    expect(result.current.markers).toHaveLength(2);

    act(() => {
      result.current.clearMarkers();
    });

    expect(result.current.markers).toHaveLength(0);
  });

  it('should get marker by ID', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };
    const label = 'Test Marker';

    act(() => {
      result.current.addMarker(coordinates, label);
    });

    const markerId = result.current.markers[0].id;
    const foundMarker = result.current.getMarkerById(markerId);

    expect(foundMarker).toBeDefined();
    expect(foundMarker?.label).toBe(label);
    expect(foundMarker?.coordinates).toEqual(coordinates);
  });

  it('should return undefined for non-existent marker ID', () => {
    const { result } = renderHook(() => useMarkers());
    const foundMarker = result.current.getMarkerById('non-existent-id');
    expect(foundMarker).toBeUndefined();
  });

  it('should generate unique IDs for each marker', () => {
    const { result } = renderHook(() => useMarkers());
    const coordinates: CoordinatePair = { latitude: 49.50278, longitude: -123.50556 };

    act(() => {
      result.current.addMarker(coordinates);
      result.current.addMarker(coordinates);
      result.current.addMarker(coordinates);
    });

    const ids = result.current.markers.map(marker => marker.id);
    const uniqueIds = new Set(ids);
    
    expect(uniqueIds.size).toBe(3);
  });
});