import { useState } from "react";
import { MoreVertical, Scale, Target, TrendingDown, Activity, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface HealthData {
  date: string; // YYYY-MM-DD
  weight?: string;
  calories?: string;
  protein?: string;
  water?: string;
}

interface ResultsScreenProps {
  todaysWeight?: string;
  currentWeight: string;
  currentWeightUnit: "kg" | "lbs";
  goalWeight: string;
  goalWeightUnit: "kg" | "lbs";
  height: string;
  heightUnit: "cm" | "in";
  sex: "Male" | "Female" | "Other";
  displayWeightUnit: "Kilograms" | "Pounds" | "Stones";
  healthData?: HealthData[];
  startDate?: string; // YYYY-MM-DD - date when the user started (to place initial weight)
}

export function ResultsScreen({
  todaysWeight,
  currentWeight,
  currentWeightUnit,
  goalWeight,
  goalWeightUnit,
  height,
  heightUnit,
  sex,
  displayWeightUnit,
  healthData = [],
  startDate
}: ResultsScreenProps) {
  const [activeRange, setActiveRange] = useState<"1M" | "3M" | "6M" | "All">("1M");
  const [dateRangeStart, setDateRangeStart] = useState(0);
  const [dateRangeEnd, setDateRangeEnd] = useState(100);

  // Helper functions
  const toKg = (weight: string, unit: "kg" | "lbs"): number => {
    const val = parseFloat(weight.replace(",", "."));
    if (isNaN(val)) return 0;
    return unit === "lbs" ? val * 0.453592 : val;
  };

  const convertWeight = (weightKg: number, targetUnit: "Kilograms" | "Pounds" | "Stones"): number => {
    if (targetUnit === "Pounds") return weightKg * 2.20462;
    if (targetUnit === "Stones") return weightKg * 0.157473;
    return weightKg;
  };

  const getUnitAbbr = (unit: "Kilograms" | "Pounds" | "Stones"): string => {
    if (unit === "Kilograms") return "kg";
    if (unit === "Pounds") return "lbs";
    return "st";
  };

  const toMeters = (heightVal: string, unit: "cm" | "in"): number => {
    const val = parseFloat(heightVal.replace(",", "."));
    if (isNaN(val)) return 0;
    return unit === "in" ? val * 0.0254 : val / 100;
  };

  const calculateBMI = (weightKg: number, heightM: number): number => {
    if (heightM === 0) return 0;
    return weightKg / (heightM * heightM);
  };

  const formatNumber = (num: number, decimals: number = 1): string => {
    return num.toFixed(decimals).replace(".", ",");
  };

  // Calculate values
  const unitAbbr = getUnitAbbr(displayWeightUnit);
  const currentWeightKg = toKg(currentWeight, currentWeightUnit);
  const goalWeightKg = toKg(goalWeight, goalWeightUnit);
  const resultsWeightKg = todaysWeight ? toKg(todaysWeight, currentWeightUnit) : currentWeightKg;
  const heightM = toMeters(height, heightUnit);

  const startWeight = convertWeight(currentWeightKg, displayWeightUnit);
  const goalWeightDisplay = convertWeight(goalWeightKg, displayWeightUnit);
  const currentWeightDisplay = convertWeight(resultsWeightKg, displayWeightUnit);
  
  const totalChangeKg = currentWeightKg - resultsWeightKg;
  const totalChange = convertWeight(Math.abs(totalChangeKg), displayWeightUnit);
  const totalChangeSign = totalChangeKg >= 0 ? "-" : "+";
  
  const toGoalKg = resultsWeightKg - goalWeightKg;
  const toGoal = convertWeight(Math.abs(toGoalKg), displayWeightUnit);

  const currentBMI = calculateBMI(resultsWeightKg, heightM);
  const startBMI = calculateBMI(currentWeightKg, heightM);

  // Generate chart data from actual health data
  const generateChartData = () => {
    const data: Array<{ date: string; weight: number; fullDate: Date }> = [];
    
    // Add initial weight point (from settings) at start date
    const initialDate = startDate ? new Date(startDate) : new Date();
    const initialWeightKg = currentWeightKg;
    const initialWeightDisplay = convertWeight(initialWeightKg, displayWeightUnit);
    
    // Format the start date as YYYY-MM-DD to compare with health data
    const startDateStr = `${initialDate.getFullYear()}-${String(initialDate.getMonth() + 1).padStart(2, '0')}-${String(initialDate.getDate()).padStart(2, '0')}`;
    
    // Check if there's health data for the start date
    const hasHealthDataForStartDate = healthData.some(
      entry => entry.date === startDateStr && entry.weight
    );
    
    // Only add initial weight if there's no health data for that date
    if (!hasHealthDataForStartDate) {
      data.push({
        date: `${initialDate.getDate()}/${initialDate.getMonth() + 1}`,
        weight: parseFloat(initialWeightDisplay.toFixed(1)),
        fullDate: initialDate,
      });
    }
    
    // Add all weight entries from healthData
    healthData.forEach(entry => {
      if (entry.weight) {
        const [year, month, day] = entry.date.split('-').map(Number);
        const entryDate = new Date(year, month - 1, day);
        const weightKg = toKg(entry.weight, currentWeightUnit);
        const weightDisplay = convertWeight(weightKg, displayWeightUnit);
        
        data.push({
          date: `${entryDate.getDate()}/${entryDate.getMonth() + 1}`,
          weight: parseFloat(weightDisplay.toFixed(1)),
          fullDate: entryDate,
        });
      }
    });
    
    // Sort by date
    data.sort((a, b) => a.fullDate.getTime() - b.fullDate.getTime());
    
    return data;
  };

  const chartData = generateChartData();

  const stats = [
    {
      icon: Scale,
      label: "Start Weight",
      value: formatNumber(startWeight),
      unit: unitAbbr,
      color: "#06b6d4",
    },
    {
      icon: Target,
      label: "Goal Weight",
      value: goalWeight ? formatNumber(goalWeightDisplay) : "0,0",
      unit: unitAbbr,
      color: "#8b5cf6",
    },
    {
      icon: Scale,
      label: "Current Weight",
      value: formatNumber(currentWeightDisplay),
      unit: unitAbbr,
      color: "#10b981",
    },
    {
      icon: TrendingDown,
      label: "Total Change",
      value: todaysWeight ? `${totalChangeSign}${formatNumber(totalChange)}` : "0,0",
      unit: unitAbbr,
      color: "#06b6d4",
    },
    {
      icon: Target,
      label: "To Goal",
      value: goalWeight ? formatNumber(toGoal) : "0,0",
      unit: unitAbbr,
      color: "#f97316",
    },
    {
      icon: Activity,
      label: "Current BMI",
      value: height ? formatNumber(currentBMI) : "0,0",
      unit: "",
      color: "#3b82f6",
    },
    {
      icon: Activity,
      label: "Start BMI",
      value: height ? formatNumber(startBMI) : "0,0",
      unit: "",
      color: "#f59e0b",
    },
  ];

  const rangeOptions: Array<"1M" | "3M" | "6M" | "All"> = ["1M", "3M", "6M", "All"];

  return (
    <div className="px-3 pt-4 pb-48">
      {/* Top Navigation */}
      <h1 className="mb-4 text-center" style={{
        fontSize: '1.125rem',
        fontWeight: '600',
        color: '#1f2937',
        letterSpacing: '-0.02em',
      }}>
        Results
      </h1>

      {/* Range Selector */}
      <div 
        className="mb-4 p-2 rounded-2xl flex gap-2"
        style={{
          background: '#f8fafc',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        {rangeOptions.map((range) => (
          <button
            key={range}
            onClick={() => setActiveRange(range)}
            className="flex-1 py-2.5 rounded-xl transition-all active:scale-95"
            style={{
              background: activeRange === range
                ? 'rgba(6, 182, 212, 0.1)'
                : 'transparent',
              boxShadow: activeRange === range
                ? '0 1px 2px rgba(6, 182, 212, 0.15)'
                : 'none',
              border: activeRange === range
                ? '1px solid rgba(6, 182, 212, 0.2)'
                : '1px solid transparent',
              color: activeRange === range ? '#0891b2' : '#64748b',
              fontWeight: activeRange === range ? '500' : '400',
              fontSize: '0.875rem',
              letterSpacing: '-0.01em',
            }}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Weight Graph Block */}
      <div 
        className="mb-4 p-5 rounded-2xl"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        <h3 style={{
          fontSize: '0.9375rem',
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.01em',
          marginBottom: '1rem',
        }}>
          Weight
        </h3>

        {/* Chart */}
        <div style={{ width: '100%', height: '220px' }}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickFormatter={(value) => `${value} ${unitAbbr}`}
              />
              <Tooltip 
                contentStyle={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  color: '#1f2937',
                }}
                labelStyle={{ color: '#64748b', fontWeight: '400' }}
                formatter={(value: number) => [`${value} ${unitAbbr}`, 'Weight']}
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="url(#lineGradient)" 
                strokeWidth={2.5}
                dot={{ 
                  fill: '#06b6d4', 
                  strokeWidth: 2, 
                  stroke: '#ffffff',
                  r: 4 
                }}
                activeDot={{ 
                  r: 6, 
                  fill: '#06b6d4',
                  stroke: '#ffffff',
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats Grid */}
      <div>
        <h3 style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.01em',
          marginBottom: '0.75rem',
        }}>
          Results Summary
        </h3>
        
        {/* Unified Results Card */}
        <div
          className="p-5 rounded-2xl"
          style={{
            background: '#FFFFFF',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          {/* Row 1: Start Weight | Goal Weight */}
          <div className="grid grid-cols-2 gap-4 mb-4 pb-4" style={{
            borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
          }}>
            {/* Start Weight */}
            <div className="flex items-start gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(6, 182, 212, 0.15)',
                  border: '1px solid rgba(6, 182, 212, 0.2)'
                }}
              >
                <Scale className="w-4 h-4" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5" style={{ 
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{formatNumber(startWeight)}</span>
                  <span style={{
                    fontSize: '0.6875rem',
                    fontWeight: '400',
                    color: '#94a3b8'
                  }}>
                    {unitAbbr}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '500',
                  color: '#64748b',
                  letterSpacing: '-0.01em'
                }}>
                  Start Weight
                </div>
              </div>
            </div>

            {/* Goal Weight */}
            <div className="flex items-start gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(139, 92, 246, 0.15)',
                  border: '1px solid rgba(139, 92, 246, 0.2)'
                }}
              >
                <Target className="w-4 h-4" style={{ color: '#8b5cf6', strokeWidth: 1.5 }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5" style={{ 
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{goalWeight ? formatNumber(goalWeightDisplay) : "0,0"}</span>
                  <span style={{
                    fontSize: '0.6875rem',
                    fontWeight: '400',
                    color: '#94a3b8'
                  }}>
                    {unitAbbr}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '500',
                  color: '#64748b',
                  letterSpacing: '-0.01em'
                }}>
                  Goal Weight
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Current Weight | Total Change */}
          <div className="grid grid-cols-2 gap-4 mb-4 pb-4" style={{
            borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
          }}>
            {/* Current Weight - More prominent */}
            <div className="flex items-start gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}
              >
                <Scale className="w-5 h-5" style={{ color: '#10b981', strokeWidth: 1.5 }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5" style={{ 
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{formatNumber(currentWeightDisplay)}</span>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#64748b'
                  }}>
                    {unitAbbr}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '600',
                  color: '#64748b',
                  letterSpacing: '-0.01em'
                }}>
                  Current Weight
                </div>
              </div>
            </div>

            {/* Total Change - More prominent */}
            <div className="flex items-start gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(145deg, #e3f9fc, #cef3f7)',
                  boxShadow: 'inset 2px 2px 4px #bfe8f0, inset -1px -1px 3px #ffffff',
                }}
              >
                <TrendingDown className="w-5 h-5" style={{ color: '#80deea' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5" style={{ 
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#334155',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{todaysWeight ? `${totalChangeSign}${formatNumber(totalChange)}` : "0,0"}</span>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#64748b'
                  }}>
                    {unitAbbr}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '600',
                  color: '#64748b',
                  letterSpacing: '-0.01em'
                }}>
                  Total Change
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: To Goal | BMI (Current + Start) */}
          <div className="grid grid-cols-2 gap-4">
            {/* To Goal */}
            <div className="flex items-start gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(145deg, #fff3e0, #ffe0cc)',
                  boxShadow: 'inset 2px 2px 4px #e8d0b8, inset -1px -1px 3px #ffffff',
                }}
              >
                <Target className="w-4 h-4" style={{ color: '#ffab91' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5" style={{ 
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#475569',
                  letterSpacing: '-0.02em'
                }}>
                  <span>{goalWeight ? formatNumber(toGoal) : "0,0"}</span>
                  <span style={{
                    fontSize: '0.6875rem',
                    fontWeight: '500',
                    color: '#94a3b8'
                  }}>
                    {unitAbbr}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '500',
                  color: '#94a3b8',
                  letterSpacing: '-0.01em'
                }}>
                  To Goal
                </div>
              </div>
            </div>

            {/* BMI Pair (Current + Start) */}
            <div className="flex items-start gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(145deg, #e8f4fd, #d4ebfa)',
                  boxShadow: 'inset 2px 2px 4px #c0dde8, inset -1px -1px 3px #ffffff',
                }}
              >
                <Activity className="w-4 h-4" style={{ color: '#a5d6f7' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-0.5">
                  <div style={{ 
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#475569',
                    letterSpacing: '-0.02em'
                  }}>
                    {height ? formatNumber(currentBMI) : "0,0"}
                  </div>
                  <div style={{ 
                    fontSize: '0.9375rem',
                    fontWeight: '600',
                    color: '#94a3b8',
                    letterSpacing: '-0.01em'
                  }}>
                    / {height ? formatNumber(startBMI) : "0,0"}
                  </div>
                </div>
                <div style={{
                  fontSize: '0.6875rem',
                  fontWeight: '500',
                  color: '#94a3b8',
                  letterSpacing: '-0.01em'
                }}>
                  Current / Start BMI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}