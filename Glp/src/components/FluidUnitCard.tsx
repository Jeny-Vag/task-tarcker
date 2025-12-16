import { Droplet } from "lucide-react";

interface FluidUnitCardProps {
  selectedUnit?: "Ounces" | "Milliliters";
  onUnitChange: (unit: "Ounces" | "Milliliters") => void;
}

export function FluidUnitCard({ 
  selectedUnit = "Milliliters",
  onUnitChange
}: FluidUnitCardProps) {
  const units: ("Ounces" | "Milliliters")[] = ["Ounces", "Milliliters"];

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
            background: 'linear-gradient(145deg, #4fc3f7, #29b6f6)',
            boxShadow: '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff',
          }}
        >
          <Droplet className="w-4 h-4" style={{ color: '#ffffff' }} />
        </div>
        <label style={{
          fontSize: '0.875rem',
          fontWeight: '700',
          color: '#334155',
          letterSpacing: '-0.01em'
        }}>
          Fluid Unit
        </label>
      </div>

      {/* Segmented Control */}
      <div 
        className="relative flex p-1 rounded-full"
        style={{
          background: 'linear-gradient(145deg, #e8f4f8, #deeef5)',
          boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.06), inset -2px -2px 4px rgba(255,255,255,0.8)',
        }}
      >
        {units.map((unit) => (
          <button
            key={unit}
            onClick={() => onUnitChange(unit)}
            className="relative flex-1 py-3 rounded-full transition-all duration-300"
            style={{
              background: selectedUnit === unit 
                ? 'linear-gradient(145deg, #4fc3f7, #29b6f6)' 
                : 'transparent',
              boxShadow: selectedUnit === unit 
                ? '3px 3px 6px #c8d8dc, -2px -2px 5px #ffffff' 
                : 'none',
              fontSize: '0.875rem',
              fontWeight: '700',
              color: selectedUnit === unit ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em',
            }}
          >
            {unit === "Ounces" ? "oz" : "ml"}
          </button>
        ))}
      </div>
    </div>
  );
}
