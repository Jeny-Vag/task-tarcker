import { X, Check } from "lucide-react";
import { useState } from "react";

interface DosageDropdownProps {
  selectedDosage: string;
  onSelect: (dosage: string) => void;
  onClose: () => void;
}

const dosages = ["0.25 mg", "0.5 mg", "1.0 mg", "2.0 mg"];

export function DosageDropdown({ selectedDosage, onSelect, onClose }: DosageDropdownProps) {
  const [customDosage, setCustomDosage] = useState("");
  const [isCustomInput, setIsCustomInput] = useState(false);

  // Extract numeric value from selectedDosage (e.g., "2.0 mg" -> "2.0")
  const getNumericValue = (dosage: string) => {
    const match = dosage.match(/(\d+\.?\d*)/);
    return match ? match[1] : "";
  };

  const handleCustomDosageSubmit = () => {
    const value = customDosage.trim();
    if (value && !isNaN(parseFloat(value)) && parseFloat(value) > 0) {
      const formattedDosage = `${parseFloat(value).toFixed(2)} mg`;
      onSelect(formattedDosage);
      onClose();
    }
  };

  const handleCustomInputFocus = () => {
    setIsCustomInput(true);
    // Extract numeric value if a predefined dosage is selected
    if (selectedDosage && dosages.includes(selectedDosage)) {
      setCustomDosage(getNumericValue(selectedDosage));
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{
        background: 'rgba(0, 0, 0, 0.25)',
        backdropFilter: 'blur(4px)'
      }}
      onClick={onClose}
    >
      <div 
        className="w-full max-w-sm rounded-3xl p-6"
        style={{
          background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
          boxShadow: '8px 8px 20px #c8d8dc, -8px -8px 20px #ffffff, 0 0 0 1px rgba(255,255,255,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#1e293b',
            letterSpacing: '-0.02em'
          }}>
            Dosage Strength
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{
              background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
              boxShadow: '3px 3px 6px #d1dfe3, -3px -3px 6px #ffffff',
            }}
          >
            <X className="w-5 h-5" style={{ color: '#64748b' }} />
          </button>
        </div>

        {/* Dosage Grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {dosages.map((dosage) => {
            const isSelected = dosage === selectedDosage;
            return (
              <button
                key={dosage}
                onClick={() => onSelect(dosage)}
                className="p-4 rounded-2xl transition-all active:scale-95 relative"
                style={isSelected ? {
                  background: 'linear-gradient(145deg, #80cbc4, #4db6ac)',
                  boxShadow: '4px 4px 10px #c8d8dc, -2px -2px 8px #ffffff, inset 0 2px 0 rgba(255,255,255,0.2)',
                } : {
                  background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
                  boxShadow: '4px 4px 8px #d1dfe3, -4px -4px 8px #ffffff',
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <span style={{
                    fontSize: '0.9375rem',
                    fontWeight: '700',
                    color: isSelected ? '#ffffff' : '#334155',
                    letterSpacing: '-0.01em'
                  }}>
                    {dosage}
                  </span>
                  {isSelected && (
                    <Check 
                      className="w-4 h-4" 
                      style={{ color: '#ffffff' }}
                      strokeWidth={3}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Dosage Input */}
        <div className="space-y-2">
          <label style={{
            fontSize: '0.75rem',
            fontWeight: '600',
            color: '#64748b',
            letterSpacing: '-0.01em',
            display: 'block'
          }}>
            Or enter custom dosage:
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.01"
              min="0"
              value={customDosage}
              onChange={(e) => setCustomDosage(e.target.value)}
              onFocus={handleCustomInputFocus}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleCustomDosageSubmit();
                }
              }}
              placeholder="e.g., 1.5"
              className="flex-1 p-3 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                fontSize: '0.875rem',
                color: '#1f2937',
                fontWeight: '500'
              }}
            />
            <span style={{
              alignSelf: 'center',
              fontSize: '0.875rem',
              color: '#64748b',
              fontWeight: '500',
              paddingRight: '8px'
            }}>
              mg
            </span>
            <button
              onClick={handleCustomDosageSubmit}
              disabled={!customDosage || isNaN(parseFloat(customDosage)) || parseFloat(customDosage) <= 0}
              className="px-4 py-3 rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: customDosage && !isNaN(parseFloat(customDosage)) && parseFloat(customDosage) > 0
                  ? 'linear-gradient(145deg, #80cbc4, #4db6ac)'
                  : 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
                boxShadow: customDosage && !isNaN(parseFloat(customDosage)) && parseFloat(customDosage) > 0
                  ? '4px 4px 10px #c8d8dc, -2px -2px 8px #ffffff'
                  : '3px 3px 6px #d1dfe3, -3px -3px 6px #ffffff',
                color: customDosage && !isNaN(parseFloat(customDosage)) && parseFloat(customDosage) > 0
                  ? '#ffffff'
                  : '#64748b',
                fontSize: '0.875rem',
                fontWeight: '600',
                letterSpacing: '-0.01em'
              }}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
