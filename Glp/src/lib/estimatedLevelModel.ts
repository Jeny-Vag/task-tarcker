import { Shot, MedicationKey, TimeRange, MedicationParams } from "./types";

/**
 * Result of estimated level calculation
 */
export type EstimatedLevelSeries = {
  points: { t: number; y: number }[];  // t: epoch ms, y: dose-equivalent mg
  current: number;                       // Current level in dose-equivalent mg
  maxRaw: number;                       // Maximum raw level value (for reference)
};

/**
 * Sampling intervals for each time range (in hours)
 * Note: Custom range uses adaptive sampling based on duration
 */
const SAMPLING_INTERVALS: Record<Exclude<TimeRange, "Custom">, number> = {
  "1W": 2,    // Every 2 hours
  "1M": 6,    // Every 6 hours
  "3M": 12,   // Every 12 hours
  "6M": 24,   // Every 1 day
  "1Y": 48,   // Every 2 days
};

/**
 * Calculate time range boundaries in milliseconds
 * Today's date is positioned in the center of the range for better visibility
 */
function getTimeRangeBounds(range: TimeRange, now: Date): { start: number; end: number } {
  const nowTime = now.getTime();
  let rangeDuration: number; // Total duration of the range in ms
  
  switch (range) {
    case "1W":
      rangeDuration = 7 * 24 * 60 * 60 * 1000;
      break;
    case "1M":
      rangeDuration = 30 * 24 * 60 * 60 * 1000;
      break;
    case "3M":
      rangeDuration = 90 * 24 * 60 * 60 * 1000;
      break;
    case "6M":
      rangeDuration = 180 * 24 * 60 * 60 * 1000;
      break;
    case "1Y":
      rangeDuration = 365 * 24 * 60 * 60 * 1000;
      break;
  }
  
  // Position today in the center: show half range before today, half after
  // This ensures today is always visible in the center of the chart
  const halfRange = rangeDuration / 2;
  const start = nowTime - halfRange;
  const end = nowTime + halfRange;
  
  return { start, end };
}

/**
 * Calculate elimination rate constant from half-life
 */
function getEliminationRate(halfLifeHours: number): number {
  return Math.log(2) / halfLifeHours;
}

/**
 * Calculate contribution of a single shot at time t using elimination-only model
 */
function calculateShotContributionElimination(
  doseMg: number,
  timeSinceShotHours: number,
  k: number
): number {
  if (timeSinceShotHours < 0) return 0;
  return doseMg * Math.exp(-k * timeSinceShotHours);
}

/**
 * Calculate contribution of a single shot at time t using absorption + elimination model
 */
function calculateShotContributionAbsorption(
  doseMg: number,
  timeSinceShotHours: number,
  k: number,
  ka: number
): number {
  if (timeSinceShotHours < 0) return 0;
  
  const dt = timeSinceShotHours;
  if (ka === k) {
    // Handle edge case where ka == k
    return doseMg * dt * Math.exp(-k * dt);
  }
  
  return doseMg * (ka / (ka - k)) * (Math.exp(-k * dt) - Math.exp(-ka * dt));
}

/**
 * Calculate total estimated level at time t from all shots
 */
function calculateTotalLevel(
  shots: Shot[],
  timeMs: number,
  params: MedicationParams
): number {
  const k = getEliminationRate(params.halfLifeHours);
  let total = 0;
  
  for (const shot of shots) {
    const shotTimeMs = new Date(shot.takenAt).getTime();
    const timeSinceShotHours = (timeMs - shotTimeMs) / (1000 * 60 * 60);
    
    // Ignore future shots
    if (timeSinceShotHours < 0) continue;
    
    if (params.ka !== undefined) {
      // Use absorption + elimination model
      total += calculateShotContributionAbsorption(shot.doseMg, timeSinceShotHours, k, params.ka);
    } else {
      // Use elimination-only model
      total += calculateShotContributionElimination(shot.doseMg, timeSinceShotHours, k);
    }
  }
  
  return total;
}

/**
 * Build estimated level time-series for the selected range
 * 
 * @param shots - Array of shot records
 * @param medication - Selected medication type
 * @param range - Time range (1W, 1M, 3M, 6M, 1Y, Custom)
 * @param now - Current date/time
 * @param paramsByMedication - Pharmacokinetic parameters for each medication
 * @param customRange - Optional custom date range (required when range is "Custom")
 * @returns Estimated level series with raw values in mg
 */
export function buildEstimatedLevelSeries(
  shots: Shot[],
  medication: MedicationKey,
  range: TimeRange,
  now: Date,
  paramsByMedication: Record<MedicationKey, MedicationParams>,
  customRange?: { start: Date; end: Date }
): EstimatedLevelSeries {
  // Filter shots by medication
  const filteredShots = shots.filter(shot => shot.medication === medication);
  
  // If no shots, return empty series
  if (filteredShots.length === 0) {
    return {
      points: [],
      current: 0,
      maxRaw: 0,
    };
  }
  
  const params = paramsByMedication[medication];
  
  // Get time range bounds - use custom range if provided
  let start: number;
  let end: number;
  
  if (range === "Custom" && customRange) {
    start = customRange.start.getTime();
    end = customRange.end.getTime();
  } else {
    const bounds = getTimeRangeBounds(range, now);
    start = bounds.start;
    end = bounds.end;
  }
  
  // Calculate appropriate sampling interval based on range duration
  const rangeDurationHours = (end - start) / (1000 * 60 * 60);
  let samplingIntervalHours: number;
  
  if (range === "Custom") {
    // For custom range, use adaptive sampling based on duration
    if (rangeDurationHours <= 168) { // <= 1 week
      samplingIntervalHours = 2;
    } else if (rangeDurationHours <= 720) { // <= 1 month
      samplingIntervalHours = 6;
    } else if (rangeDurationHours <= 2160) { // <= 3 months
      samplingIntervalHours = 12;
    } else if (rangeDurationHours <= 4320) { // <= 6 months
      samplingIntervalHours = 24;
    } else {
      samplingIntervalHours = 48;
    }
  } else {
    samplingIntervalHours = SAMPLING_INTERVALS[range];
  }
  
  const samplingIntervalMs = samplingIntervalHours * 60 * 60 * 1000;
  
  // Generate time points
  const points: { t: number; y: number }[] = [];
  let maxRaw = 0;
  const nowTime = now.getTime();
  
  for (let t = start; t <= end; t += samplingIntervalMs) {
    const level = calculateTotalLevel(filteredShots, t, params);
    maxRaw = Math.max(maxRaw, level);
    points.push({ t, y: level });
  }
  
  // Return raw values in mg (dose-equivalent), not normalized
  // Get current level at "now" time (not the last point, since today is in center)
  let current = 0;
  
  // Find the point closest to "now" or calculate level at "now" directly
  if (points.length > 0) {
    // Find closest point to now
    const closestPoint = points.reduce((closest, point) => {
      const closestDist = Math.abs(closest.t - nowTime);
      const pointDist = Math.abs(point.t - nowTime);
      return pointDist < closestDist ? point : closest;
    });
    
    // If the closest point is very close to now (within sampling interval), use it
    // Otherwise calculate directly at now
    if (Math.abs(closestPoint.t - nowTime) < samplingIntervalMs) {
      current = closestPoint.y;
    } else {
      // Calculate level directly at now
      current = calculateTotalLevel(filteredShots, nowTime, params);
    }
  }
  
  return {
    points: points, // Raw values in mg
    current: Math.round(current * 10) / 10, // Round to 1 decimal, in mg
    maxRaw,
  };
}
