/**
 * OpenLayers Map Container Component
 * @fileoverview Main map component with OpenLayers integration
 */

import React, { useEffect, useRef, useState } from 'react';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { fromLonLat } from 'ol/proj';
import { Style, Circle, Fill, Stroke, Text } from 'ol/style';
import type { CoordinatePair, MapMarker } from '../../types/coordinates';

interface MapContainerProps {
  /** Array of markers to display on the map */
  markers: MapMarker[];
  /** Callback when map is clicked */
  onMapClick?: (coordinates: CoordinatePair) => void;
  /** Custom CSS classes */
  className?: string;
}

/**
 * OpenLayers map container component
 * Displays OSM tiles with coordinate markers
 */
export const MapContainer: React.FC<MapContainerProps> = ({
  markers,
  onMapClick,
  className = '',
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Map | null>(null);
  const vectorSourceRef = useRef<VectorSource>(new VectorSource());

  // Initialize map
  useEffect(() => {
    if (!mapRef.current) return;

    const vectorLayer = new VectorLayer({
      source: vectorSourceRef.current,
      style: new Style({
        image: new Circle({
          radius: 8,
          fill: new Fill({ color: '#ef4444' }),
          stroke: new Stroke({ color: '#ffffff', width: 2 }),
        }),
        text: new Text({
          font: '12px Calibri,sans-serif',
          fill: new Fill({ color: '#000000' }),
          stroke: new Stroke({ color: '#ffffff', width: 3 }),
          offsetY: -15,
        }),
      }),
    });

    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        vectorLayer,
      ],
      view: new View({
        center: fromLonLat([106.8456, -6.2088]), // Jakarta, Indonesia
        zoom: 10,
      }),
    });

    // Handle map clicks
    map.on('click', (event) => {
      const coordinate = event.coordinate;
      const [longitude, latitude] = fromLonLat(coordinate, 'EPSG:4326');
      onMapClick?.({ latitude, longitude });
    });

    mapInstanceRef.current = map;

    return () => {
      map.setTarget(undefined);
      mapInstanceRef.current = null;
    };
  }, [onMapClick]);

  // Update markers
  useEffect(() => {
    if (!vectorSourceRef.current) return;

    // Clear existing features
    vectorSourceRef.current.clear();

    // Add new markers
    markers.forEach((marker) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([marker.coordinates.longitude, marker.coordinates.latitude])),
      });

      feature.setStyle(
        new Style({
          image: new Circle({
            radius: 8,
            fill: new Fill({ color: '#3b82f6' }),
            stroke: new Stroke({ color: '#ffffff', width: 2 }),
          }),
          text: new Text({
            text: marker.label || '',
            font: '12px Calibri,sans-serif',
            fill: new Fill({ color: '#000000' }),
            stroke: new Stroke({ color: '#ffffff', width: 3 }),
            offsetY: -20,
          }),
        })
      );

      vectorSourceRef.current?.addFeature(feature);
    });

    // Center map on latest marker
    if (markers.length > 0 && mapInstanceRef.current) {
      const latestMarker = markers[markers.length - 1];
      const view = mapInstanceRef.current.getView();
      view.animate({
        center: fromLonLat([latestMarker.coordinates.longitude, latestMarker.coordinates.latitude]),
        zoom: 15,
        duration: 1000,
      });
    }
  }, [markers]);

  return (
    <div className={`relative ${className}`}>
      <div
        ref={mapRef}
        className="w-full h-full rounded-lg overflow-hidden shadow-lg"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
};