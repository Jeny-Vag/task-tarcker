import { Calendar } from "lucide-react";

interface DaysBetweenShotsCardProps {
  selectedDays?: number;
  onDaysChange: (days: number) => void;
}

export function DaysBetweenShotsCard({ 
  selectedDays = 7,
  onDaysChange
}: DaysBetweenShotsCardProps) {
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
            background: 'linear-gradient(145deg, #ffb74d, #ffa726)',
            boxShadow: '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff',
          }}
        >
          <Calendar className="w-4 h-4" style={{ color: '#ffffff' }} />
        </div>
        <label style={{
          fontSize: '0.875rem',
          fontWeight: '700',
          color: '#334155',
          letterSpacing: '-0.01em'
        }}>
          Days Between Shots
        </label>
      </div>

      <div className="flex items-center gap-3">
        {/* Days Input */}
        <div 
          className="flex-1 p-4 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
          }}
        >
          <input
            type="number"
            value={selectedDays}
            onChange={(e) => onDaysChange(parseInt(e.target.value) || 0)}
            placeholder="7"
            min="1"
            max="365"
            className="w-full bg-transparent focus:outline-none"
            style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#1e293b',
              letterSpacing: '-0.02em'
            }}
          />
        </div>

        {/* Days Label */}
        <div 
          className="px-5 py-3 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #ffb74d, #ffa726)',
            boxShadow: '4px 4px 8px #c8d8dc, -3px -3px 6px #ffffff',
            fontSize: '0.875rem',
            fontWeight: '700',
            color: '#ffffff',
            letterSpacing: '-0.01em'
          }}
        >
          days
        </div>
      </div>

      <p style={{
        fontSize: '0.6875rem',
        fontWeight: '500',
        color: '#94a3b8',
        letterSpacing: '-0.01em',
        marginTop: '0.75rem',
        textAlign: 'center'
      }}>
        This will be automatically set in the Add Shot screen
      </p>
    </div>
  );
}