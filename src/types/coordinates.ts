/**
 * Coordinate system types and interfaces
 * @fileoverview Comprehensive type definitions for coordinate conversion system
 * supporting both DMS (Degrees, Minutes, Seconds) and DD (Decimal Degrees) formats
 * 
 * This module provides all necessary TypeScript interfaces and types for handling
 * geographic coordinates in various formats, ensuring type safety throughout the application.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since 2024-01-01
 */

/**
 * DMS (Degrees, Minutes, Seconds) coordinate format
 * 
 * Represents coordinates in the traditional geographic format where:
 * - Degrees: Whole number of degrees (0-90 for latitude, 0-180 for longitude)
 * - Minutes: Fractional part in minutes (0-59)
 * - Seconds: Further fractional part in seconds (0-59.999...)
 * - Direction: Cardinal direction (N/S for latitude, E/W for longitude)
 * 
 * @example
 * ```typescript
 * const latitude: DMSCoordinate = {
 *   degrees: 49,
 *   minutes: 30,
 *   seconds: 10.5,
 *   direction: 'N'
 * };
 * ```
 */
export interface DMSCoordinate {
   /** Whole degrees (0-90 for latitude, 0-180 for longitude) */
  degrees: number;
   /** Minutes component (0-59) */
  minutes: number;
   /** Seconds component (0-59.999...) */
  seconds: number;
   /** Cardinal direction indicator */
  direction: 'N' | 'S' | 'E' | 'W';
}

/**
 * DD (Decimal Degrees) coordinate format
 * 
 * Represents coordinates in decimal format commonly used in digital systems.
 * The value is always positive, with direction indicated separately.
 * 
 * @example
 * ```typescript
 * const longitude: DDCoordinate = {
 *   value: 123.50556,
 *   direction: 'W'
 * };
 * ```
 */
export interface DDCoordinate {
   /** Decimal degrees value (always positive) */
  value: number;
   /** Cardinal direction indicator */
  direction: 'N' | 'S' | 'E' | 'W';
}

/**
 * Complete coordinate pair with latitude and longitude
 * 
 * Standard format for representing a geographic location with both
 * latitude and longitude in decimal degrees. Negative values indicate
 * South (latitude) or West (longitude).
 * 
 * @example
 * ```typescript
 * const vancouver: CoordinatePair = {
 *   latitude: 49.50278,   // North
 *   longitude: -123.50556 // West
 * };
 * ```
 */
export interface CoordinatePair {
   /** Latitude in decimal degrees (-90 to 90) */
  latitude: number;
   /** Longitude in decimal degrees (-180 to 180) */
  longitude: number;
}

/**
 * DMS coordinate input for form
 * 
 * Complete input structure for DMS coordinate conversion forms,
 * containing both latitude and longitude in DMS format.
 * 
 * @example
 * ```typescript
 * const dmsInput: DMSInput = {
 *   latitude: { degrees: 49, minutes: 30, seconds: 10, direction: 'N' },
 *   longitude: { degrees: 123, minutes: 30, seconds: 20, direction: 'W' }
 * };
 * ```
 */
export interface DMSInput {
   /** Latitude coordinate in DMS format */
  latitude: DMSCoordinate;
   /** Longitude coordinate in DMS format */
  longitude: DMSCoordinate;
}

/**
 * DD coordinate input for form
 * 
 * Complete input structure for DD coordinate conversion forms,
 * containing both latitude and longitude in DD format.
 * 
 * @example
 * ```typescript
 * const ddInput: DDInput = {
 *   latitude: { value: 49.50278, direction: 'N' },
 *   longitude: { value: 123.50556, direction: 'W' }
 * };
 * ```
 */
export interface DDInput {
   /** Latitude coordinate in DD format */
  latitude: DDCoordinate;
   /** Longitude coordinate in DD format */
  longitude: DDCoordinate;
}

/**
 * Conversion modes for the form
 * 
 * Defines the available conversion directions in the application.
 * Used to control form behavior and validation logic.
 * 
 * @example
 * ```typescript
 * const mode: ConversionMode = 'DMS_TO_DD';
 * ```
 */
export type ConversionMode = 'DMS_TO_DD' | 'DD_TO_DMS';

/**
 * Map marker interface
 * 
 * Represents a point of interest on the map with associated metadata.
 * Each marker has a unique identifier and timestamp for tracking purposes.
 * 
 * @example
 * ```typescript
 * const marker: MapMarker = {
 *   id: 'marker-123',
 *   coordinates: { latitude: 49.50278, longitude: -123.50556 },
 *   label: 'Vancouver, BC',
 *   timestamp: new Date()
 * };
 * ```
 */
export interface MapMarker {
   /** Unique identifier for the marker */
  id: string;
   /** Geographic coordinates of the marker */
  coordinates: CoordinatePair;
   /** Optional display label for the marker */
  label?: string;
   /** Creation timestamp */
  timestamp: Date;
}