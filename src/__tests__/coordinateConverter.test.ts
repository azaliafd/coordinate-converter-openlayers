/**
 * Coordinate Converter Unit Tests
 * @fileoverview Jest tests for coordinate conversion utilities
 */

import {
  dmsToDD,
  ddToDMS,
  convertDMSToCoordinatePair,
  convertDDToCoordinatePair,
  formatDMS,
  formatDD,
  validateCoordinates,
} from '../utils/coordinateConverter';
import type { DMSCoordinate, DDCoordinate } from '../types/coordinates';

describe('Coordinate Converter', () => {
  describe('dmsToDD', () => {
    it('should convert DMS to DD correctly for positive coordinates', () => {
      const dms: DMSCoordinate = { degrees: 49, minutes: 30, seconds: 10, direction: 'N' };
      const result = dmsToDD(dms);
      expect(result).toBeCloseTo(49.50278, 5);
    });

    it('should convert DMS to DD correctly for negative coordinates', () => {
      const dms: DMSCoordinate = { degrees: 123, minutes: 30, seconds: 20, direction: 'W' };
      const result = dmsToDD(dms);
      expect(result).toBeCloseTo(-123.50556, 5);
    });

    it('should handle zero values', () => {
      const dms: DMSCoordinate = { degrees: 0, minutes: 0, seconds: 0, direction: 'N' };
      const result = dmsToDD(dms);
      expect(result).toBe(0);
    });

    it('should throw error for invalid minutes', () => {
      const dms: DMSCoordinate = { degrees: 10, minutes: 60, seconds: 0, direction: 'N' };
      expect(() => dmsToDD(dms)).toThrow();
    });

    it('should throw error for invalid seconds', () => {
      const dms: DMSCoordinate = { degrees: 10, minutes: 30, seconds: 60, direction: 'N' };
      expect(() => dmsToDD(dms)).toThrow();
    });
  });

  describe('ddToDMS', () => {
    it('should convert DD to DMS correctly for positive latitude', () => {
      const result = ddToDMS(49.50278, true);
      expect(result.degrees).toBe(49);
      expect(result.minutes).toBe(30);
      expect(result.seconds).toBeCloseTo(10, 1);
      expect(result.direction).toBe('N');
    });

    it('should convert DD to DMS correctly for negative longitude', () => {
      const result = ddToDMS(-123.50556, false);
      expect(result.degrees).toBe(123);
      expect(result.minutes).toBe(30);
      expect(result.seconds).toBeCloseTo(20, 1);
      expect(result.direction).toBe('W');
    });

    it('should handle zero values', () => {
      const result = ddToDMS(0, true);
      expect(result.degrees).toBe(0);
      expect(result.minutes).toBe(0);
      expect(result.seconds).toBe(0);
      expect(result.direction).toBe('N');
    });

    it('should throw error for invalid latitude', () => {
      expect(() => ddToDMS(91, true)).toThrow();
      expect(() => ddToDMS(-91, true)).toThrow();
    });

    it('should throw error for invalid longitude', () => {
      expect(() => ddToDMS(181, false)).toThrow();
      expect(() => ddToDMS(-181, false)).toThrow();
    });
  });

  describe('convertDMSToCoordinatePair', () => {
    it('should convert DMS input to coordinate pair', () => {
      const dmsInput = {
        latitude: { degrees: 49, minutes: 30, seconds: 10, direction: 'N' as const },
        longitude: { degrees: 123, minutes: 30, seconds: 20, direction: 'W' as const },
      };
      
      const result = convertDMSToCoordinatePair(dmsInput);
      expect(result.latitude).toBeCloseTo(49.50278, 5);
      expect(result.longitude).toBeCloseTo(-123.50556, 5);
    });
  });

  describe('convertDDToCoordinatePair', () => {
    it('should convert DD input to coordinate pair', () => {
      const ddInput = {
        latitude: { value: 49.50278, direction: 'N' as const },
        longitude: { value: 123.50556, direction: 'W' as const },
      };
      
      const result = convertDDToCoordinatePair(ddInput);
      expect(result.latitude).toBeCloseTo(49.50278, 5);
      expect(result.longitude).toBeCloseTo(-123.50556, 5);
    });

    it('should handle positive directions correctly', () => {
      const ddInput = {
        latitude: { value: 49.50278, direction: 'N' as const },
        longitude: { value: 123.50556, direction: 'E' as const },
      };
      
      const result = convertDDToCoordinatePair(ddInput);
      expect(result.latitude).toBeCloseTo(49.50278, 5);
      expect(result.longitude).toBeCloseTo(123.50556, 5);
    });
  });

  describe('formatDMS', () => {
    it('should format DMS coordinate correctly', () => {
      const dms: DMSCoordinate = { degrees: 49, minutes: 30, seconds: 10, direction: 'N' };
      const result = formatDMS(dms);
      expect(result).toBe("49°30'10\" N");
    });
  });

  describe('formatDD', () => {
    it('should format DD coordinate correctly', () => {
      const result = formatDD(49.50278, 'N');
      expect(result).toBe('49.502780° N');
    });

    it('should handle negative values with absolute formatting', () => {
      const result = formatDD(-123.50556, 'W');
      expect(result).toBe('123.505560° W');
    });
  });

  describe('validateCoordinates', () => {
    it('should validate correct coordinates', () => {
      const coords = { latitude: 49.50278, longitude: -123.50556 };
      expect(validateCoordinates(coords)).toBe(true);
    });

    it('should reject invalid latitude', () => {
      const coords = { latitude: 91, longitude: -123.50556 };
      expect(validateCoordinates(coords)).toBe(false);
    });

    it('should reject invalid longitude', () => {
      const coords = { latitude: 49.50278, longitude: -181 };
      expect(validateCoordinates(coords)).toBe(false);
    });

    it('should validate boundary coordinates', () => {
      const coords1 = { latitude: 90, longitude: 180 };
      const coords2 = { latitude: -90, longitude: -180 };
      expect(validateCoordinates(coords1)).toBe(true);
      expect(validateCoordinates(coords2)).toBe(true);
    });
  });

  describe('Bidirectional Conversion Accuracy', () => {
    it('should maintain accuracy in DMS -> DD -> DMS conversion', () => {
      const originalDMS: DMSCoordinate = { degrees: 49, minutes: 30, seconds: 10.5, direction: 'N' };
      
      const dd = dmsToDD(originalDMS);
      const convertedDMS = ddToDMS(dd, true);
      
      expect(convertedDMS.degrees).toBe(originalDMS.degrees);
      expect(convertedDMS.minutes).toBe(originalDMS.minutes);
      expect(convertedDMS.seconds).toBeCloseTo(originalDMS.seconds, 1);
      expect(convertedDMS.direction).toBe(originalDMS.direction);
    });

    it('should maintain accuracy in DD -> DMS -> DD conversion', () => {
      const originalDD = 49.50278;
      
      const dms = ddToDMS(originalDD, true);
      const convertedDD = dmsToDD(dms);
      
      expect(convertedDD).toBeCloseTo(originalDD, 5);
    });
  });
});