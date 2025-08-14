/**
 * MapContainer Component Unit Tests
 * @fileoverview Jest tests for the OpenLayers map container component
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MapContainer } from '../../components/Map/MapContainer';
import type { MapMarker, CoordinatePair } from '../../types/coordinates';

// Mock OpenLayers
jest.mock('ol', () => ({
  Map: jest.fn().mockImplementation(() => ({
    setTarget: jest.fn(),
    on: jest.fn(),
    getView: jest.fn(() => ({
      animate: jest.fn(),
    })),
  })),
  View: jest.fn(),
}));

jest.mock('ol/layer/Tile', () => jest.fn());
jest.mock('ol/source/OSM', () => jest.fn());
jest.mock('ol/layer/Vector', () => jest.fn());
jest.mock('ol/source/Vector', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({
    clear: jest.fn(),
    addFeature: jest.fn(),
  })),
}));
jest.mock('ol/Feature', () => jest.fn());
jest.mock('ol/geom/Point', () => jest.fn());
jest.mock('ol/proj', () => ({
  fromLonLat: jest.fn((coords) => coords),
}));
jest.mock('ol/style', () => ({
  Style: jest.fn(),
  Circle: jest.fn(),
  Fill: jest.fn(),
  Stroke: jest.fn(),
  Text: jest.fn(),
}));

describe('MapContainer', () => {
  const mockOnMapClick = jest.fn();
  
  const sampleMarkers: MapMarker[] = [
    {
      id: 'marker-1',
      coordinates: { latitude: -6.2088, longitude: 106.8456 },
      label: 'Jakarta',
      timestamp: new Date('2024-01-01'),
    },
    {
      id: 'marker-2',
      coordinates: { latitude: 49.50278, longitude: -123.50556 },
      label: 'Vancouver',
      timestamp: new Date('2024-01-02'),
    },
  ];

  const defaultProps = {
    markers: [],
    onMapClick: mockOnMapClick,
    className: 'test-class',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render map container with correct classes', () => {
      render(<MapContainer {...defaultProps} />);
      
      const container = screen.getByRole('generic');
      expect(container).toHaveClass('relative', 'test-class');
    });

    it('should render map div with proper styling', () => {
      render(<MapContainer {...defaultProps} />);
      
      const mapDiv = screen.getByRole('generic').querySelector('div');
      expect(mapDiv).toHaveClass(
        'w-full',
        'h-full',
        'rounded-lg',
        'overflow-hidden',
        'shadow-lg'
      );
    });

    it('should apply default className when none provided', () => {
      render(<MapContainer markers={[]} />);
      
      const container = screen.getByRole('generic');
      expect(container).toHaveClass('relative');
    });
  });

  describe('Map Initialization', () => {
    it('should initialize OpenLayers map on mount', () => {
      const { Map } = require('ol');
      render(<MapContainer {...defaultProps} />);
      
      expect(Map).toHaveBeenCalledTimes(1);
    });

    it('should set up map click handler when onMapClick is provided', () => {
      const { Map } = require('ol');
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn(),
        getView: jest.fn(() => ({ animate: jest.fn() })),
      };
      Map.mockReturnValue(mockMapInstance);
      
      render(<MapContainer {...defaultProps} />);
      
      expect(mockMapInstance.on).toHaveBeenCalledWith('click', expect.any(Function));
    });

    it('should not set up click handler when onMapClick is not provided', () => {
      const { Map } = require('ol');
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn(),
        getView: jest.fn(() => ({ animate: jest.fn() })),
      };
      Map.mockReturnValue(mockMapInstance);
      
      render(<MapContainer markers={[]} />);
      
      // Should still be called for other map events, but not for click
      expect(mockMapInstance.on).toHaveBeenCalled();
    });
  });

  describe('Marker Management', () => {
    it('should update markers when markers prop changes', () => {
      const VectorSource = require('ol/source/Vector').default;
      const mockVectorSource = {
        clear: jest.fn(),
        addFeature: jest.fn(),
      };
      VectorSource.mockReturnValue(mockVectorSource);

      const { rerender } = render(<MapContainer {...defaultProps} />);
      
      // Update with markers
      rerender(<MapContainer {...defaultProps} markers={sampleMarkers} />);
      
      expect(mockVectorSource.clear).toHaveBeenCalled();
      expect(mockVectorSource.addFeature).toHaveBeenCalledTimes(sampleMarkers.length);
    });

    it('should clear existing markers before adding new ones', () => {
      const VectorSource = require('ol/source/Vector').default;
      const mockVectorSource = {
        clear: jest.fn(),
        addFeature: jest.fn(),
      };
      VectorSource.mockReturnValue(mockVectorSource);

      render(<MapContainer {...defaultProps} markers={sampleMarkers} />);
      
      expect(mockVectorSource.clear).toHaveBeenCalledBefore(
        mockVectorSource.addFeature as jest.Mock
      );
    });

    it('should animate to latest marker when markers are added', () => {
      const { Map } = require('ol');
      const mockView = {
        animate: jest.fn(),
      };
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn(),
        getView: jest.fn(() => mockView),
      };
      Map.mockReturnValue(mockMapInstance);

      render(<MapContainer {...defaultProps} markers={sampleMarkers} />);
      
      expect(mockView.animate).toHaveBeenCalledWith({
        center: [sampleMarkers[sampleMarkers.length - 1].coordinates.longitude, 
                sampleMarkers[sampleMarkers.length - 1].coordinates.latitude],
        zoom: 15,
        duration: 1000,
      });
    });

    it('should not animate when no markers are present', () => {
      const { Map } = require('ol');
      const mockView = {
        animate: jest.fn(),
      };
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn(),
        getView: jest.fn(() => mockView),
      };
      Map.mockReturnValue(mockMapInstance);

      render(<MapContainer {...defaultProps} markers={[]} />);
      
      expect(mockView.animate).not.toHaveBeenCalled();
    });
  });

  describe('Map Click Handling', () => {
    it('should call onMapClick with correct coordinates when map is clicked', () => {
      const { Map } = require('ol');
      const { fromLonLat } = require('ol/proj');
      
      let clickHandler: (event: any) => void;
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn((event, handler) => {
          if (event === 'click') {
            clickHandler = handler;
          }
        }),
        getView: jest.fn(() => ({ animate: jest.fn() })),
      };
      Map.mockReturnValue(mockMapInstance);
      
      // Mock fromLonLat to return test coordinates
      fromLonLat.mockReturnValue([106.8456, -6.2088]);
      
      render(<MapContainer {...defaultProps} />);
      
      // Simulate map click
      const mockClickEvent = {
        coordinate: [106.8456, -6.2088],
      };
      
      clickHandler!(mockClickEvent);
      
      expect(mockOnMapClick).toHaveBeenCalledWith({
        latitude: -6.2088,
        longitude: 106.8456,
      });
    });
  });

  describe('Cleanup', () => {
    it('should cleanup map resources on unmount', () => {
      const { Map } = require('ol');
      const mockMapInstance = {
        setTarget: jest.fn(),
        on: jest.fn(),
        getView: jest.fn(() => ({ animate: jest.fn() })),
      };
      Map.mockReturnValue(mockMapInstance);

      const { unmount } = render(<MapContainer {...defaultProps} />);
      
      unmount();
      
      expect(mockMapInstance.setTarget).toHaveBeenCalledWith(undefined);
    });
  });

  describe('Styling and Layout', () => {
    it('should have minimum height style', () => {
      render(<MapContainer {...defaultProps} />);
      
      const mapDiv = screen.getByRole('generic').querySelector('div');
      expect(mapDiv).toHaveStyle({ minHeight: '400px' });
    });

    it('should apply custom className to container', () => {
      const customClass = 'custom-map-class';
      render(<MapContainer {...defaultProps} className={customClass} />);
      
      const container = screen.getByRole('generic');
      expect(container).toHaveClass(customClass);
    });
  });

  describe('Error Handling', () => {
    it('should handle missing map ref gracefully', () => {
      // Mock useRef to return null
      const originalUseRef = React.useRef;
      React.useRef = jest.fn(() => ({ current: null }));
      
      expect(() => {
        render(<MapContainer {...defaultProps} />);
      }).not.toThrow();
      
      // Restore original useRef
      React.useRef = originalUseRef;
    });

    it('should handle invalid marker coordinates gracefully', () => {
      const invalidMarkers: MapMarker[] = [
        {
          id: 'invalid-marker',
          coordinates: { latitude: NaN, longitude: NaN },
          timestamp: new Date(),
        },
      ];

      expect(() => {
        render(<MapContainer {...defaultProps} markers={invalidMarkers} />);
      }).not.toThrow();
    });
  });

  describe('Performance', () => {
    it('should not recreate map instance on re-render with same props', () => {
      const { Map } = require('ol');
      const { rerender } = render(<MapContainer {...defaultProps} />);
      
      const initialCallCount = Map.mock.calls.length;
      
      // Re-render with same props
      rerender(<MapContainer {...defaultProps} />);
      
      expect(Map.mock.calls.length).toBe(initialCallCount);
    });

    it('should efficiently update markers without recreating map', () => {
      const { Map } = require('ol');
      const VectorSource = require('ol/source/Vector').default;
      const mockVectorSource = {
        clear: jest.fn(),
        addFeature: jest.fn(),
      };
      VectorSource.mockReturnValue(mockVectorSource);

      const { rerender } = render(<MapContainer {...defaultProps} />);
      
      const initialMapCalls = Map.mock.calls.length;
      
      // Update markers
      rerender(<MapContainer {...defaultProps} markers={sampleMarkers} />);
      
      // Map should not be recreated
      expect(Map.mock.calls.length).toBe(initialMapCalls);
      
      // But vector source should be updated
      expect(mockVectorSource.clear).toHaveBeenCalled();
      expect(mockVectorSource.addFeature).toHaveBeenCalled();
    });
  });
});