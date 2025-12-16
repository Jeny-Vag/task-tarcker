import { X, Check } from "lucide-react";

interface MedicationDropdownProps {
  selectedMedication: string;
  onSelect: (medication: string) => void;
  onClose: () => void;
}

const medications = [
  "Ozempic®",
  "Mounjaro®",
  "Wegovy®",
  "Zepbound®",
  "Semaglutide",
  "Tirzepatide"
];

export function MedicationDropdown({ selectedMedication, onSelect, onClose }: MedicationDropdownProps) {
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
            Medication Name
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

        {/* List */}
        <div className="space-y-3">
          {medications.map((medication) => {
            const isSelected = medication === selectedMedication;
            return (
              <button
                key={medication}
                onClick={() => onSelect(medication)}
                className="w-full p-4 rounded-2xl transition-all active:scale-98 flex items-center justify-between"
                style={isSelected ? {
                  background: 'linear-gradient(145deg, #80cbc4, #4db6ac)',
                  boxShadow: '4px 4px 10px #c8d8dc, -2px -2px 8px #ffffff, inset 0 2px 0 rgba(255,255,255,0.2)',
                } : {
                  background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
                  boxShadow: '4px 4px 8px #d1dfe3, -4px -4px 8px #ffffff',
                }}
              >
                <span style={{
                  fontSize: '0.9375rem',
                  fontWeight: '600',
                  color: isSelected ? '#ffffff' : '#1e293b',
                  letterSpacing: '-0.01em'
                }}>
                  {medication}
                </span>
                {isSelected && (
                  <Check 
                    className="w-5 h-5" 
                    style={{ color: '#ffffff' }}
                    strokeWidth={3}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
