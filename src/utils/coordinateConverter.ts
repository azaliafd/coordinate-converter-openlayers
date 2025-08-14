/**
 * Coordinate conversion utilities
 * @fileoverview Comprehensive utility functions for converting between DMS (Degrees, Minutes, Seconds) 
 * and DD (Decimal Degrees) coordinate formats with validation and formatting capabilities
 * 
 * @author Development Team
 * @version 1.0.0
 * @since 2024-01-01
 */

import type { DMSCoordinate, DDCoordinate, CoordinatePair, DMSInput, DDInput } from '../types/coordinates';

/**
 * Converts DMS (Degrees, Minutes, Seconds) to DD (Decimal Degrees)
 * 
 * This function performs the mathematical conversion from the traditional DMS format
 * to the modern decimal degrees format commonly used in digital mapping systems.
 * 
 * @param dms - DMS coordinate object
 * @returns Decimal degrees value
 * @throws {Error} When DMS values are invalid (negative degrees, minutes/seconds >= 60)
 * 
 * @example
 * ```typescript
 * const result = dmsToDD({ degrees: 49, minutes: 30, seconds: 10, direction: 'N' });
 * // result: 49.50278
 * ```
 * 
 * @example
 * ```typescript
 * // Converting southern latitude
 * const southLat = dmsToDD({ degrees: 33, minutes: 56, seconds: 33, direction: 'S' });
 * // result: -33.94250
 * ```
 */
export const dmsToDD = (dms: DMSCoordinate): number => {
  const { degrees, minutes, seconds, direction } = dms;
  
  // Validate input values
  if (degrees < 0 || minutes < 0 || minutes >= 60 || seconds < 0 || seconds >= 60) {
    throw new Error('Invalid DMS values: degrees must be positive, minutes and seconds must be 0-59');
  }
  
  // Convert to decimal degrees
  let decimal = Math.abs(degrees) + minutes / 60 + seconds / 3600;
  
  // Apply direction (negative for South and West)
  if (direction === 'S' || direction === 'W') {
    decimal = -decimal;
  }
  
  return parseFloat(decimal.toFixed(6));
};

/**
 * Converts DD (Decimal Degrees) to DMS (Degrees, Minutes, Seconds)
 * 
 * This function converts decimal degrees back to the traditional DMS format,
 * useful for display purposes or when working with systems that require DMS input.
 * 
 * @param dd - Decimal degrees value
 * @param isLatitude - Whether this is a latitude coordinate
 * @returns DMS coordinate object
 * @throws {Error} When DD values are outside valid ranges (-90 to 90 for latitude, -180 to 180 for longitude)
 * 
 * @example
 * ```typescript
 * const result = ddToDMS(49.50278, true);
 * // result: { degrees: 49, minutes: 30, seconds: 10, direction: 'N' }
 * ```
 * 
 * @example
 * ```typescript
 * // Converting negative longitude
 * const westLon = ddToDMS(-123.50556, false);
 * // result: { degrees: 123, minutes: 30, seconds: 20, direction: 'W' }
 * ```
 */
export const ddToDMS = (dd: number, isLatitude: boolean): DMSCoordinate => {
  // Validate input
  if (isLatitude && (dd < -90 || dd > 90)) {
    throw new Error('Latitude must be between -90 and 90 degrees');
  }
  if (!isLatitude && (dd < -180 || dd > 180)) {
    throw new Error('Longitude must be between -180 and 180 degrees');
  }
  
  const isNegative = dd < 0;
  const absoluteDD = Math.abs(dd);
  
  const degrees = Math.floor(absoluteDD);
  const minutesFloat = (absoluteDD - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = parseFloat(((minutesFloat - minutes) * 60).toFixed(2));
  
  let direction: 'N' | 'S' | 'E' | 'W';
  if (isLatitude) {
    direction = isNegative ? 'S' : 'N';
  } else {
    direction = isNegative ? 'W' : 'E';
  }
  
  return { degrees, minutes, seconds, direction };
};

/**
 * Converts DMS input to coordinate pair
 * 
 * This is a convenience function that converts both latitude and longitude
 * from DMS format to a standardized coordinate pair in decimal degrees.
 * 
 * @param dmsInput - DMS input object with latitude and longitude
 * @returns Coordinate pair in decimal degrees
 * @throws {Error} When any DMS values are invalid
 * 
 * @example
 * ```typescript
 * const dmsInput = {
 *   latitude: { degrees: 49, minutes: 30, seconds: 10, direction: 'N' },
 *   longitude: { degrees: 123, minutes: 30, seconds: 20, direction: 'W' }
 * };
 * const result = convertDMSToCoordinatePair(dmsInput);
 * // result: { latitude: 49.50278, longitude: -123.50556 }
 * ```
 */
export const convertDMSToCoordinatePair = (dmsInput: DMSInput): CoordinatePair => {
  const latitude = dmsToDD(dmsInput.latitude);
  const longitude = dmsToDD(dmsInput.longitude);
  
  return { latitude, longitude };
};

/**
 * Converts DD input to coordinate pair
 * 
 * This function processes decimal degrees input with direction indicators
 * and converts them to a standardized coordinate pair format.
 * 
 * @param ddInput - DD input object with latitude and longitude
 * @returns Coordinate pair in decimal degrees
 * 
 * @example
 * ```typescript
 * const ddInput = {
 *   latitude: { value: 49.50278, direction: 'N' },
 *   longitude: { value: 123.50556, direction: 'W' }
 * };
 * const result = convertDDToCoordinatePair(ddInput);
 * // result: { latitude: 49.50278, longitude: -123.50556 }
 * ```
 */
export const convertDDToCoordinatePair = (ddInput: DDInput): CoordinatePair => {
  let latitude = ddInput.latitude.value;
  let longitude = ddInput.longitude.value;
  
  // Apply direction
  if (ddInput.latitude.direction === 'S') latitude = -Math.abs(latitude);
  if (ddInput.latitude.direction === 'N') latitude = Math.abs(latitude);
  if (ddInput.longitude.direction === 'W') longitude = -Math.abs(longitude);
  if (ddInput.longitude.direction === 'E') longitude = Math.abs(longitude);
  
  return { latitude, longitude };
};

/**
 * Formats DMS coordinate for display
 * 
 * Creates a human-readable string representation of DMS coordinates
 * following the standard geographic notation format.
 * 
 * @param dms - DMS coordinate object
 * @returns Formatted string representation
 * 
 * @example
 * ```typescript
 * const dms = { degrees: 49, minutes: 30, seconds: 10.5, direction: 'N' };
 * const formatted = formatDMS(dms);
 * // result: "49°30'10.5\" N"
 * ```
 */
export const formatDMS = (dms: DMSCoordinate): string => {
  return `${dms.degrees}°${dms.minutes}'${dms.seconds}" ${dms.direction}`;
};

/**
 * Formats DD coordinate for display
 * 
 * Creates a human-readable string representation of decimal degrees
 * with appropriate precision and direction indicator.
 * 
 * @param dd - Decimal degrees value
 * @param direction - Cardinal direction
 * @returns Formatted string representation
 * 
 * @example
 * ```typescript
 * const formatted = formatDD(49.50278, 'N');
 * // result: "49.502780° N"
 * ```
 * 
 * @example
 * ```typescript
 * const formatted = formatDD(-123.50556, 'W');
 * // result: "123.505560° W"
 * ```
 */
export const formatDD = (dd: number, direction: string): string => {
  return `${Math.abs(dd).toFixed(6)}° ${direction}`;
};

/**
 * Validates coordinate pair
 * 
 * Performs comprehensive validation of coordinate pairs to ensure they
 * fall within valid geographic ranges and are suitable for mapping operations.
 * 
 * @param coordinates - Coordinate pair to validate
 * @returns Boolean indicating if coordinates are valid
 * 
 * @example
 * ```typescript
 * const valid = validateCoordinates({ latitude: 49.50278, longitude: -123.50556 });
 * // result: true
 * 
 * const invalid = validateCoordinates({ latitude: 95, longitude: -123.50556 });
 * // result: false
 * ```
 * 
 * @see {@link https://en.wikipedia.org/wiki/Geographic_coordinate_system} Geographic coordinate system
 */
export const validateCoordinates = (coordinates: CoordinatePair): boolean => {
  const { latitude, longitude } = coordinates;
  return (
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
};