import { Calendar, Clock, Syringe, MapPin, Edit2 } from "lucide-react";

export interface ShotData {
  id: string;
  date: Date;
  time: string;
  medication: string;
  dosage: string;
  injectionSite: string;
  painLevel: number;
  notes: string;
  daysBetweenShots: number;
  sideEffects?: string[];
  sideEffectNote?: string;
}

interface ShotHistoryCardProps {
  shot: ShotData;
  onEdit: (shot: ShotData) => void;
}

export function ShotHistoryCard({ shot, onEdit }: ShotHistoryCardProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatDayOfWeek = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getPainLevelColor = (level: number) => {
    if (level === 0) return '#10b981';
    if (level <= 2) return '#f59e0b';
    if (level <= 4) return '#ef4444';
    return '#dc2626';
  };

  const getPainLevelText = (level: number) => {
    if (level === 0) return 'No Pain';
    if (level <= 2) return 'Mild';
    if (level <= 4) return 'Moderate';
    return 'Severe';
  };

  return (
    <div 
      className="rounded-2xl p-5 mb-3"
      style={{
        background: '#FFFFFF',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(0, 0, 0, 0.06)'
      }}
    >
      {/* Header with date and medication */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div style={{
            fontSize: '1.125rem',
            fontWeight: '600',
            color: '#1f2937',
            letterSpacing: '-0.02em',
            marginBottom: '0.25rem'
          }}>
            {shot.medication}
          </div>
          <div style={{
            fontSize: '0.8125rem',
            fontWeight: '500',
            color: '#64748b',
            letterSpacing: '-0.01em'
          }}>
            {formatDayOfWeek(shot.date)}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div 
            className="px-3 py-1.5 rounded-xl"
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#10b981',
              letterSpacing: '-0.01em'
            }}
          >
            {shot.dosage}
          </div>
          <button
            onClick={() => onEdit(shot)}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{
              background: '#f8fafc',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <Edit2 className="w-4 h-4" style={{ color: '#64748b', strokeWidth: 1.5 }} />
          </button>
        </div>
      </div>

      {/* Date and Time */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(59, 130, 246, 0.15)',
              border: '1px solid rgba(59, 130, 246, 0.2)'
            }}
          >
            <Calendar className="w-4 h-4" style={{ color: '#3b82f6', strokeWidth: 1.5 }} />
          </div>
          <span style={{
            fontSize: '0.8125rem',
            fontWeight: '500',
            color: '#1f2937',
            letterSpacing: '-0.01em'
          }}>
            {formatDate(shot.date)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(139, 92, 246, 0.15)',
              border: '1px solid rgba(139, 92, 246, 0.2)'
            }}
          >
            <Clock className="w-4 h-4" style={{ color: '#8b5cf6', strokeWidth: 1.5 }} />
          </div>
          <span style={{
            fontSize: '0.8125rem',
            fontWeight: '500',
            color: '#1f2937',
            letterSpacing: '-0.01em'
          }}>
            {shot.time}
          </span>
        </div>
      </div>

      {/* Injection Site */}
      <div className="flex items-center gap-2 mb-3">
        <div 
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}
        >
          <MapPin className="w-4 h-4" style={{ color: '#f59e0b', strokeWidth: 1.5 }} />
        </div>
        <span style={{
          fontSize: '0.8125rem',
          fontWeight: '500',
          color: '#1f2937',
          letterSpacing: '-0.01em'
        }}>
          {shot.injectionSite}
        </span>
      </div>

      {/* Pain Level */}
      <div className="mb-3">
        <div style={{
          fontSize: '0.6875rem',
          fontWeight: '600',
          color: '#64748b',
          letterSpacing: '0.05em',
          marginBottom: '0.5rem'
        }}>
          PAIN LEVEL
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
            <div 
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${(shot.painLevel / 5) * 100}%`,
                background: getPainLevelColor(shot.painLevel)
              }}
            />
          </div>
          <div 
            className="px-2.5 py-1 rounded-lg"
            style={{
              background: '#f8fafc',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              fontSize: '0.75rem',
              fontWeight: '500',
              color: getPainLevelColor(shot.painLevel),
              letterSpacing: '-0.01em',
              minWidth: '70px',
              textAlign: 'center'
            }}
          >
            {getPainLevelText(shot.painLevel)}
          </div>
        </div>
      </div>

      {/* Side Effects */}
      {(shot.sideEffects && shot.sideEffects.length > 0) || shot.sideEffectNote ? (
        <div 
          className="rounded-xl p-3 mb-3"
          style={{
            background: '#f8fafc',
            border: '1px solid rgba(0, 0, 0, 0.04)'
          }}
        >
          <div style={{
            fontSize: '0.6875rem',
            fontWeight: '600',
            color: '#64748b',
            letterSpacing: '0.05em',
            marginBottom: '0.5rem'
          }}>
            SIDE EFFECTS
          </div>
          {shot.sideEffects && shot.sideEffects.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {shot.sideEffects.map((effect, index) => (
                <div
                  key={index}
                  className="px-2.5 py-1 rounded-full"
                  style={{
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    color: '#10b981',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {effect}
                </div>
              ))}
            </div>
          )}
          {shot.sideEffectNote && (
            <div style={{
              fontSize: '0.8125rem',
              fontWeight: '400',
              color: '#475569',
              letterSpacing: '-0.01em',
              lineHeight: '1.4',
              marginTop: shot.sideEffects && shot.sideEffects.length > 0 ? '0.5rem' : '0'
            }}>
              {shot.sideEffectNote}
            </div>
          )}
        </div>
      ) : null}

      {/* Notes */}
      {shot.notes && (
        <div 
          className="rounded-xl p-3"
          style={{
            background: '#f8fafc',
            border: '1px solid rgba(0, 0, 0, 0.04)'
          }}
        >
          <div style={{
            fontSize: '0.6875rem',
            fontWeight: '600',
            color: '#64748b',
            letterSpacing: '0.05em',
            marginBottom: '0.375rem'
          }}>
            NOTES
          </div>
          <div style={{
            fontSize: '0.8125rem',
            fontWeight: '400',
            color: '#475569',
            letterSpacing: '-0.01em',
            lineHeight: '1.4'
          }}>
            {shot.notes}
          </div>
        </div>
      )}
    </div>
  );
}