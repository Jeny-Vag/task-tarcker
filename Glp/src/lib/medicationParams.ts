import { MedicationKey, MedicationParams } from "./types";

/**
 * Pharmacokinetic parameters for each medication.
 * These are configurable and should be updated based on published literature.
 * 
 * Note: These values are approximations for educational purposes only.
 * Not medical advice. Consult clinical sources for authoritative values.
 */
export const MEDICATION_PARAMS: Record<MedicationKey, MedicationParams> = {
  semaglutide: {
    halfLifeHours: 168, // ~7 days (approximate)
    ka: 0.5, // Optional: absorption rate constant (1/hours)
  },
  tirzepatide: {
    halfLifeHours: 120, // ~5 days (approximate)
    ka: 0.6, // Optional: absorption rate constant (1/hours)
  },
};

/**
 * Helper to get medication key from medication name string
 * Maps common medication names to MedicationKey
 */
export function getMedicationKey(medicationName: string): MedicationKey | null {
  const normalized = medicationName.toLowerCase();
  
  if (normalized.includes("semaglutide") || normalized.includes("ozempic") || normalized.includes("wegovy")) {
    return "semaglutide";
  }
  
  if (normalized.includes("tirzepatide") || normalized.includes("mounjaro") || normalized.includes("zepbound")) {
    return "tirzepatide";
  }
  
  return null;
}
