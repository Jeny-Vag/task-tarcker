import { Shot, MedicationKey } from './types';
import { ShotData } from '../components/ShotHistoryCard';
import { getMedicationKey } from './medicationParams';

/**
 * Convert ShotData (UI format) to Shot (model format)
 */
export function convertShotDataToShot(shotData: ShotData): Shot | null {
  // Extract medication key from medication name
  const medicationKey = getMedicationKey(shotData.medication);
  if (!medicationKey) {
    console.warn(`Unknown medication: ${shotData.medication}`);
    return null;
  }

  // Parse dosage string to number (e.g., "1.0 mg" -> 1.0)
  const doseMatch = shotData.dosage.match(/(\d+\.?\d*)/);
  const doseMg = doseMatch ? parseFloat(doseMatch[1]) : 0;

  if (doseMg === 0) {
    console.warn(`Invalid dosage: ${shotData.dosage}`);
    return null;
  }

  // Combine date and time into ISO string (treat as local time)
  const year = shotData.date.getFullYear();
  const month = String(shotData.date.getMonth() + 1).padStart(2, '0');
  const day = String(shotData.date.getDate()).padStart(2, '0');
  const [hours, minutes] = shotData.time.split(':');
  
  // Create date in local timezone, then convert to ISO string
  // This preserves the local time interpretation
  const localDate = new Date(year, shotData.date.getMonth(), shotData.date.getDate(), 
                            parseInt(hours, 10), parseInt(minutes, 10), 0);
  const takenAt = localDate.toISOString();

  return {
    id: shotData.id,
    medication: medicationKey,
    doseMg,
    takenAt,
  };
}

/**
 * Convert array of ShotData to array of Shot
 */
export function convertShotsDataToShots(shotsData: ShotData[]): Shot[] {
  return shotsData
    .map(convertShotDataToShot)
    .filter((shot): shot is Shot => shot !== null);
}


