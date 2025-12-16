import { useState } from "react";

type HeightUnit = "cm" | "in";

interface HeightCardProps {
  height?: string;
  unit?: HeightUnit;
  onHeightChange: (height: string) => void;
  onUnitChange: (unit: HeightUnit) => void;
}

export function HeightCard({ 
  height = "", 
  unit = "cm",
  onHeightChange,
  onUnitChange
}: HeightCardProps) {
  return (
    <div 
      className="rounded-3xl p-5"
      style={{
        background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
        boxShadow: '6px 6px 12px #c8d8dc, -4px -4px 10px #ffffff',
      }}
    >
      <label style={{
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#64748b',
        letterSpacing: '-0.01em',
        display: 'block',
        marginBottom: '0.75rem'
      }}>
        Height
      </label>

      <div className="flex items-center gap-3">
        {/* Height Input */}
        <div 
          className="flex-1 p-4 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
          }}
        >
          <input
            type="number"
            value={height}
            onChange={(e) => onHeightChange(e.target.value)}
            placeholder={unit === "cm" ? "170" : "5'8\""}
            className="w-full bg-transparent focus:outline-none"
            style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1e293b',
              letterSpacing: '-0.01em'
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
            onClick={() => onUnitChange("cm")}
            className="px-4 py-2 rounded-xl transition-all"
            style={{
              background: unit === "cm" ? 'linear-gradient(145deg, #ffb74d, #ffa726)' : 'transparent',
              boxShadow: unit === "cm" ? '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff' : 'none',
              fontSize: '0.8125rem',
              fontWeight: '700',
              color: unit === "cm" ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            cm
          </button>
          <button
            onClick={() => onUnitChange("in")}
            className="px-4 py-2 rounded-xl transition-all"
            style={{
              background: unit === "in" ? 'linear-gradient(145deg, #ffb74d, #ffa726)' : 'transparent',
              boxShadow: unit === "in" ? '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff' : 'none',
              fontSize: '0.8125rem',
              fontWeight: '700',
              color: unit === "in" ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            in
          </button>
        </div>
      </div>
    </div>
  );
}
