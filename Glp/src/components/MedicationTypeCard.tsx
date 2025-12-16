import { ChevronRight, Pill } from "lucide-react";

interface MedicationTypeCardProps {
  selectedMedication?: string;
  onClick: () => void;
}

export function MedicationTypeCard({ 
  selectedMedication = "Ozempic",
  onClick 
}: MedicationTypeCardProps) {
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
        Medication Type
      </label>

      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 rounded-2xl transition-all active:scale-98"
        style={{
          background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
          boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
        }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(145deg, #ba68c8, #ab47bc)',
              boxShadow: '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff',
            }}
          >
            <Pill className="w-4.5 h-4.5" style={{ color: '#ffffff' }} />
          </div>
          <span style={{
            fontSize: '0.9375rem',
            fontWeight: '600',
            color: '#1e293b',
            letterSpacing: '-0.01em'
          }}>
            {selectedMedication}
          </span>
        </div>
        <ChevronRight className="w-5 h-5" style={{ color: '#94a3b8' }} />
      </button>
    </div>
  );
}
