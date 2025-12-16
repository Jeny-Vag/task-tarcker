import { Scale } from "lucide-react";

type WeightUnit = "kg" | "lbs";

interface CurrentWeightCardProps {
  weight?: string;
  unit?: WeightUnit;
  onWeightChange: (weight: string) => void;
  onUnitChange: (unit: WeightUnit) => void;
}

export function CurrentWeightCard({ 
  weight = "", 
  unit = "kg",
  onWeightChange,
  onUnitChange
}: CurrentWeightCardProps) {
  return (
    <div 
      className="rounded-3xl p-5"
      style={{
        background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
        boxShadow: '6px 6px 12px #c8d8dc, -4px -4px 10px #ffffff',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div 
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(145deg, #80deea, #4dd0e1)',
            boxShadow: '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff',
          }}
        >
          <Scale className="w-4 h-4" style={{ color: '#ffffff' }} />
        </div>
        <label style={{
          fontSize: '0.875rem',
          fontWeight: '700',
          color: '#334155',
          letterSpacing: '-0.01em'
        }}>
          Current Weight
        </label>
      </div>

      <div className="flex items-center gap-3">
        {/* Weight Input */}
        <div 
          className="flex-1 p-4 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
          }}
        >
          <input
            type="number"
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            placeholder="75.0"
            step="0.1"
            className="w-full bg-transparent focus:outline-none"
            style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#1e293b',
              letterSpacing: '-0.02em'
            }}
          />
        </div>

        {/* Unit Selector */}
        <div 
          className="flex gap-1 p-1 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
          }}
        >
          <button
            onClick={() => onUnitChange("kg")}
            className="px-4 py-2 rounded-xl transition-all"
            style={{
              background: unit === "kg" ? 'linear-gradient(145deg, #80cbc4, #4db6ac)' : 'transparent',
              boxShadow: unit === "kg" ? '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff' : 'none',
              fontSize: '0.8125rem',
              fontWeight: '700',
              color: unit === "kg" ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            kg
          </button>
          <button
            onClick={() => onUnitChange("lbs")}
            className="px-4 py-2 rounded-xl transition-all"
            style={{
              background: unit === "lbs" ? 'linear-gradient(145deg, #80cbc4, #4db6ac)' : 'transparent',
              boxShadow: unit === "lbs" ? '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff' : 'none',
              fontSize: '0.8125rem',
              fontWeight: '700',
              color: unit === "lbs" ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            lbs
          </button>
        </div>
      </div>
    </div>
  );
}
