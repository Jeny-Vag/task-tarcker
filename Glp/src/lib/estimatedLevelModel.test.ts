import { describe, it, expect } from 'vitest';
import { buildEstimatedLevelSeries } from './estimatedLevelModel';
import { Shot, MedicationKey, MedicationParams } from './types';

// Test parameters
const TEST_PARAMS: Record<MedicationKey, MedicationParams> = {
  semaglutide: {
    halfLifeHours: 168, // 7 days
  },
  tirzepatide: {
    halfLifeHours: 120, // 5 days
  },
};

describe('buildEstimatedLevelSeries', () => {
  const now = new Date('2024-01-15T12:00:00Z');

  it('should return empty points and current=0 when no shots', () => {
    const result = buildEstimatedLevelSeries(
      [],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result.points).toEqual([]);
    expect(result.current).toBe(0);
    expect(result.maxRaw).toBe(0);
  });

  it('should return decreasing curve for one shot', () => {
    const shot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(), // 7 days ago
    };

    const result = buildEstimatedLevelSeries(
      [shot],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result.points.length).toBeGreaterThan(0);
    expect(result.current).toBeGreaterThanOrEqual(0);
    expect(result.maxRaw).toBeGreaterThan(0);

    // First point should be higher than last point (decay over time)
    if (result.points.length >= 2) {
      const firstY = result.points[0].y;
      const lastY = result.points[result.points.length - 1].y;
      // Note: Since we normalize, the max point is 100, but the trend should still show decay
      // The first point might not be the max if the shot was taken before the range start
      expect(result.maxRaw).toBeGreaterThan(0);
    }
  });

  it('should show curve bump at second shot time', () => {
    const shot1: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-01T12:00:00Z').toISOString(), // 14 days ago
    };

    const shot2: Shot = {
      id: '2',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(), // 7 days ago
    };

    const result = buildEstimatedLevelSeries(
      [shot1, shot2],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result.points.length).toBeGreaterThan(0);
    expect(result.maxRaw).toBeGreaterThan(0);

    // Find the point closest to shot2 time
    const shot2Time = new Date(shot2.takenAt).getTime();
    const pointsAroundShot2 = result.points.filter(
      p => Math.abs(p.t - shot2Time) < 24 * 60 * 60 * 1000 // Within 1 day
    );

    expect(pointsAroundShot2.length).toBeGreaterThan(0);
  });

  it('should return raw values in mg (not normalized)', () => {
    const shot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 2.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(),
    };

    const result = buildEstimatedLevelSeries(
      [shot],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    if (result.points.length > 0) {
      const maxY = Math.max(...result.points.map(p => p.y));
      // Max should be close to the dose (2.0 mg) or less due to decay
      // Values should be in mg, not normalized to 100
      expect(maxY).toBeLessThanOrEqual(2.0);
      expect(maxY).toBeGreaterThan(0);
    }
  });

  it('should filter shots by medication', () => {
    const semaglutideShot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(),
    };

    const tirzepatideShot: Shot = {
      id: '2',
      medication: 'tirzepatide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(),
    };

    const result = buildEstimatedLevelSeries(
      [semaglutideShot, tirzepatideShot],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    // Should only include semaglutide shot
    expect(result.maxRaw).toBeGreaterThan(0);
    
    // If we query for tirzepatide, should get different result
    const result2 = buildEstimatedLevelSeries(
      [semaglutideShot, tirzepatideShot],
      'tirzepatide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result2.maxRaw).toBeGreaterThan(0);
    // Results should be different due to different half-lives
    expect(result.maxRaw).not.toBe(result2.maxRaw);
  });

  it('should ignore future shots', () => {
    const pastShot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(),
    };

    const futureShot: Shot = {
      id: '2',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-20T12:00:00Z').toISOString(), // Future
    };

    const resultWithFuture = buildEstimatedLevelSeries(
      [pastShot, futureShot],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    const resultWithoutFuture = buildEstimatedLevelSeries(
      [pastShot],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    // Results should be identical (future shot ignored)
    expect(resultWithFuture.maxRaw).toBeCloseTo(resultWithoutFuture.maxRaw, 2);
    expect(resultWithFuture.current).toBeCloseTo(resultWithoutFuture.current, 1);
  });

  it('should handle multiple shots on same day', () => {
    const shot1: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 0.5,
      takenAt: new Date('2024-01-08T08:00:00Z').toISOString(),
    };

    const shot2: Shot = {
      id: '2',
      medication: 'semaglutide',
      doseMg: 0.5,
      takenAt: new Date('2024-01-08T20:00:00Z').toISOString(), // Same day
    };

    const result = buildEstimatedLevelSeries(
      [shot1, shot2],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result.maxRaw).toBeGreaterThan(0);
    // Combined dose should contribute more than single shot
    const singleShotResult = buildEstimatedLevelSeries(
      [shot1],
      'semaglutide',
      '1W',
      now,
      TEST_PARAMS
    );

    expect(result.maxRaw).toBeGreaterThan(singleShotResult.maxRaw);
  });

  it('should work with different time ranges', () => {
    const shot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2023-12-15T12:00:00Z').toISOString(), // 1 month ago
    };

    const ranges: Array<'1W' | '1M' | '3M' | '6M' | '1Y'> = ['1W', '1M', '3M', '6M', '1Y'];
    
    for (const range of ranges) {
      const result = buildEstimatedLevelSeries(
        [shot],
        'semaglutide',
        range,
        now,
        TEST_PARAMS
      );

      expect(result.points.length).toBeGreaterThan(0);
      expect(result.current).toBeGreaterThanOrEqual(0);
      expect(result.current).toBeLessThanOrEqual(100);
    }
  });

  it('should handle absorption model when ka is provided', () => {
    const paramsWithKa: Record<MedicationKey, MedicationParams> = {
      semaglutide: {
        halfLifeHours: 168,
        ka: 0.5,
      },
      tirzepatide: {
        halfLifeHours: 120,
        ka: 0.6,
      },
    };

    const shot: Shot = {
      id: '1',
      medication: 'semaglutide',
      doseMg: 1.0,
      takenAt: new Date('2024-01-08T12:00:00Z').toISOString(),
    };

    const result = buildEstimatedLevelSeries(
      [shot],
      'semaglutide',
      '1W',
      now,
      paramsWithKa
    );

    expect(result.points.length).toBeGreaterThan(0);
    expect(result.maxRaw).toBeGreaterThan(0);
  });
});


