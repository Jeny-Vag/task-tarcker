/**
 * Medication types supported by the estimated level model
 */
export type MedicationKey = "semaglutide" | "tirzepatide";

/**
 * Normalized shot data for pharmacokinetic calculations
 */
export type Shot = {
  id: string;
  medication: MedicationKey;
  doseMg: number;          // Dose in milligrams (e.g., 0.25, 0.5, 1.0, 2.0)
  takenAt: string;         // ISO datetime string in user's local timezone
};

/**
 * User settings for medication tracking
 */
export type UserSettings = {
  medication: MedicationKey;
  // Optional: schedule day-of-week etc (not required for model)
};

/**
 * Time range options for the chart
 */
export type TimeRange = "1W" | "1M" | "3M" | "6M" | "1Y" | "Custom";

/**
 * Custom date range for the chart
 */
export type CustomDateRange = {
  start: Date;
  end: Date;
};

/**
 * Pharmacokinetic parameters for each medication
 */
export type MedicationParams = {
  halfLifeHours: number;
  ka?: number;  // Optional absorption rate constant (1/hours)
};
