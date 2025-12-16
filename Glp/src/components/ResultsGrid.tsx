import { TrendingUp, Calendar, Target, Percent, Activity, Scale } from "lucide-react";
import { useState } from "react";
import { BMIInfoModal } from "./BMIInfoModal";

interface ResultsGridProps {
  todaysWeight?: string;
  currentWeight: string;
  currentWeightUnit: "kg" | "lbs";
  goalWeight: string;
  goalWeightUnit: "kg" | "lbs";
  height: string;
  heightUnit: "cm" | "in";
  sex: "Male" | "Female" | "Other";
  displayWeightUnit: "Kilograms" | "Pounds" | "Stones";
}

export function ResultsGrid({
  todaysWeight,
  currentWeight,
  currentWeightUnit,
  goalWeight,
  goalWeightUnit,
  height,
  heightUnit,
  sex,
  displayWeightUnit
}: ResultsGridProps) {
  const [showBMIModal, setShowBMIModal] = useState(false);
  
  // Helper: Convert weight to kg
  const toKg = (weight: string, unit: "kg" | "lbs"): number => {
    const val = parseFloat(weight.replace(",", "."));
    if (isNaN(val)) return 0;
    return unit === "lbs" ? val * 0.453592 : val;
  };

  // Helper: Convert weight to target display unit
  const convertWeight = (weightKg: number, targetUnit: "Kilograms" | "Pounds" | "Stones"): number => {
    if (targetUnit === "Pounds") return weightKg * 2.20462;
    if (targetUnit === "Stones") return weightKg * 0.157473;
    return weightKg; // Kilograms
  };

  // Helper: Get unit abbreviation
  const getUnitAbbr = (unit: "Kilograms" | "Pounds" | "Stones"): string => {
    if (unit === "Kilograms") return "kg";
    if (unit === "Pounds") return "lbs";
    return "st";
  };

  // Helper: Convert height to meters
  const toMeters = (heightVal: string, unit: "cm" | "in"): number => {
    const val = parseFloat(heightVal.replace(",", "."));
    if (isNaN(val)) return 0;
    return unit === "in" ? val * 0.0254 : val / 100;
  };

  // Calculate BMI
  const calculateBMI = (weightKg: number, heightM: number): number => {
    if (heightM === 0) return 0;
    return weightKg / (heightM * heightM);
  };

  // Get weight from results (today's input, or fallback to current weight from settings)
  const resultsWeightKg = todaysWeight 
    ? toKg(todaysWeight, currentWeightUnit) 
    : toKg(currentWeight, currentWeightUnit);
  
  const resultsWeight = convertWeight(resultsWeightKg, displayWeightUnit);

  // Calculate Total Change (current weight from settings - today's weight)
  const currentWeightKg = toKg(currentWeight, currentWeightUnit);
  const totalChangeKg = todaysWeight ? (currentWeightKg - toKg(todaysWeight, currentWeightUnit)) : 0;
  const totalChange = convertWeight(Math.abs(totalChangeKg), displayWeightUnit);
  const totalChangeSign = totalChangeKg >= 0 ? "-" : "+";

  // Calculate Current BMI
  const heightM = toMeters(height, heightUnit);
  const bmi = calculateBMI(resultsWeightKg, heightM);

  // Calculate To Goal (goal weight - results weight)
  const goalWeightKg = toKg(goalWeight, goalWeightUnit);
  const toGoalKg = resultsWeightKg - goalWeightKg;
  const toGoal = convertWeight(Math.abs(toGoalKg), displayWeightUnit);

  // Calculate Percent (percentage of weight lost/gained relative to starting weight)
  const percentChange = currentWeightKg > 0 ? Math.abs((totalChangeKg / currentWeightKg) * 100) : 0;

  // Format number with comma as decimal separator
  const formatNumber = (num: number, decimals: number = 1): string => {
    return num.toFixed(decimals).replace(".", ",");
  };

  const unitAbbr = getUnitAbbr(displayWeightUnit);

  const results = [
    {
      icon: TrendingUp,
      label: "Total change",
      value: todaysWeight ? `${totalChangeSign}${formatNumber(totalChange)}` : "0,0",
      unit: unitAbbr,
      color: "#06b6d4",
    },
    {
      icon: Activity,
      label: "Current BMI",
      value: height && resultsWeightKg > 0 ? formatNumber(bmi) : "0,0",
      unit: "",
      color: "#3b82f6",
    },
    {
      icon: Scale,
      label: "Weight",
      value: resultsWeightKg > 0 ? formatNumber(resultsWeight) : "0,0",
      unit: unitAbbr,
      color: "#10b981",
    },
    {
      icon: Percent,
      label: "Percent",
      value: todaysWeight && currentWeightKg > 0 ? formatNumber(percentChange) : "0,0",
      unit: "%",
      color: "#f59e0b",
    },
    {
      icon: Calendar,
      label: "Weekly avg",
      value: "0,0",
      unit: `${unitAbbr}/wk`,
      color: "#f97316",
    },
    {
      icon: Target,
      label: "To goal",
      value: goalWeight && resultsWeightKg > 0 ? formatNumber(toGoal) : "0,0",
      unit: unitAbbr,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="px-3 pb-4">
      <div>
        {/* Header */}
        <h2 style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.01em',
          margin: 0,
          marginBottom: '0.75rem'
        }}>
          Results
        </h2>

        {/* Grid - 3 columns */}
        <div className="grid grid-cols-3 gap-2">
          {results.map((result, index) => {
            // Special handling for BMI card (index 1)
            const isBMICard = result.label === "Current BMI";
            
            return (
              <button
                key={index}
                onClick={isBMICard ? () => setShowBMIModal(true) : undefined}
                disabled={!isBMICard}
                className="p-3 rounded-2xl transition-all duration-300 active:scale-95 text-left"
                style={{
                  background: '#FFFFFF',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  cursor: isBMICard ? 'pointer' : 'default',
                }}
              >
                {/* Icon */}
                <div 
                  className="w-8 h-8 rounded-xl flex items-center justify-center mb-2"
                  style={{
                    background: `${result.color}10`,
                    border: `1px solid ${result.color}20`
                  }}
                >
                  <result.icon className="w-4 h-4" style={{ color: result.color, strokeWidth: 1.5 }} />
                </div>

                {/* Value with unit */}
                <div className="mb-1 flex items-baseline gap-1" style={{ 
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{result.value}</span>
                  {result.unit && (
                    <span style={{
                      fontSize: '0.6875rem',
                      fontWeight: '400',
                      color: '#94a3b8'
                    }}>
                      {result.unit}
                    </span>
                  )}
                </div>

                {/* Label */}
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '500',
                  color: '#64748b',
                  letterSpacing: '-0.01em'
                }}>
                  {result.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* BMI Info Modal */}
      {showBMIModal && (
        <BMIInfoModal currentBMI={bmi} sex={sex} onClose={() => setShowBMIModal(false)} />
      )}
    </div>
  );
}