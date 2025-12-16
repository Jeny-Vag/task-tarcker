import { useState } from "react";
import { ChevronLeft, ChevronRight, Droplet, Scale, Flame, Apple, Wine, Syringe } from "lucide-react";

interface Shot {
  date: string; // YYYY-MM-DD
  name: string;
  dose: string;
  time: string;
  site: string;
  notes?: string;
  sideEffects?: string[];
  sideEffectNote?: string;
}

interface HealthData {
  date: string; // YYYY-MM-DD
  weight?: string;
  calories?: string;
  protein?: string;
  water?: string;
}

interface CalendarScreenProps {
  shots?: Shot[];
  healthData?: HealthData[];
  weightUnit?: string;
  fluidUnit?: string;
  onEditHealthData?: (date: string, currentData?: HealthData) => void;
  onEditShot?: (shot: Shot) => void;
  onAddShot?: (date: string) => void;
}

export function CalendarScreen({ 
  shots = [], 
  healthData = [],
  weightUnit = "kg",
  fluidUnit = "ml",
  onEditHealthData,
  onEditShot,
  onAddShot
}: CalendarScreenProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date()); // Default to today

  // Get month info
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Calculate calendar grid
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7; // Monday = 0

  // Create calendar days array
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  // Helper functions
  const formatDate = (day: number): string => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const hasShot = (day: number): boolean => {
    const dateStr = formatDate(day);
    return shots.some(shot => shot.date === dateStr);
  };

  const hasHealthData = (day: number): boolean => {
    const dateStr = formatDate(day);
    const data = healthData.find(h => h.date === dateStr);
    return !!(data && (data.weight || data.calories || data.protein || data.water));
  };

  const isToday = (day: number): boolean => {
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === month && 
           today.getFullYear() === year;
  };

  const isSelected = (day: number): boolean => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && 
           selectedDate.getMonth() === month && 
           selectedDate.getFullYear() === year;
  };

  const getSelectedDayData = () => {
    if (!selectedDate) return null;
    
    const day = selectedDate.getDate();
    const dateStr = formatDate(day);
    
    const shot = shots.find(s => s.date === dateStr);
    const health = healthData.find(h => h.date === dateStr);
    
    return { day, dateStr, shot, health };
  };

  // Navigation
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const handleDayClick = (day: number) => {
    setSelectedDate(new Date(year, month, day));
  };

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const selectedData = getSelectedDayData();

  return (
    <div className="px-3 pt-4 pb-48">
      {/* Header - Month Navigator */}
      <div 
        className="mb-4 px-5 py-4 rounded-2xl flex items-center justify-between"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        <button
          onClick={previousMonth}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-95"
          style={{
            background: '#f8fafc',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          <ChevronLeft className="w-5 h-5" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
        </button>

        <h1 style={{
          fontSize: '1.125rem',
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.02em',
        }}>
          {monthName}
        </h1>

        <button
          onClick={nextMonth}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-95"
          style={{
            background: '#f8fafc',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
        </button>
      </div>

      {/* Calendar Container */}
      <div 
        className="mb-4 p-4 rounded-2xl"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {weekdays.map((day) => (
            <div
              key={day}
              className="text-center"
              style={{
                fontSize: '0.6875rem',
                fontWeight: '600',
                color: '#94a3b8',
                letterSpacing: '-0.01em',
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} />;
            }

            const hasShotToday = hasShot(day);
            const hasHealthDataToday = hasHealthData(day);
            const isTodayDate = isToday(day);
            const isSelectedDate = isSelected(day);

            return (
              <button
                key={day}
                onClick={() => handleDayClick(day)}
                className="aspect-square rounded-xl flex flex-col items-center justify-center transition-all active:scale-95 relative"
                style={{
                  background: isSelectedDate
                    ? 'rgba(6, 182, 212, 0.15)'
                    : isTodayDate
                    ? 'rgba(16, 185, 129, 0.1)'
                    : '#f8fafc',
                  boxShadow: isSelectedDate
                    ? '0 1px 3px rgba(6, 182, 212, 0.2)'
                    : isTodayDate
                    ? '0 1px 2px rgba(16, 185, 129, 0.15)'
                    : '0 1px 2px rgba(0, 0, 0, 0.04)',
                  border: isSelectedDate
                    ? '1px solid rgba(6, 182, 212, 0.3)'
                    : isTodayDate
                    ? '1px solid rgba(16, 185, 129, 0.2)'
                    : '1px solid rgba(0, 0, 0, 0.06)'
                }}
              >
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: isSelectedDate || isTodayDate ? '500' : '400',
                    color: isSelectedDate ? '#0891b2' : isTodayDate ? '#10b981' : '#64748b',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {day}
                </span>

                {/* Shot Indicator - Syringe Icon */}
                {hasShotToday && (
                  <Syringe
                    className="absolute bottom-1"
                    style={{
                      width: '10px',
                      height: '10px',
                      color: isSelectedDate ? '#0891b2' : '#10b981',
                      strokeWidth: 2,
                    }}
                  />
                )}

                {/* Health Data Indicator */}
                {hasHealthDataToday && (
                  <div
                    className="absolute top-1.5 w-1.5 h-1.5 rounded-full"
                    style={{
                      background: isSelectedDate 
                        ? '#0891b2' 
                        : '#10b981',
                      boxShadow: '0 0 3px rgba(16, 185, 129, 0.4)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Detail Card */}
      {selectedData && (
        <div
          className="p-5 rounded-2xl"
          style={{
            background: '#FFFFFF',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          {/* Date Header */}
          <h2
            className="mb-4 text-center"
            style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.02em',
            }}
          >
            {new Date(year, month, selectedData.day).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </h2>

          {/* Shot Information */}
          {selectedData.shot ? (
            <button
              onClick={() => onEditShot && onEditShot(selectedData.shot!)}
              className="mb-4 p-4 rounded-xl w-full text-left transition-all active:scale-98"
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.15)',
                cursor: onEditShot ? 'pointer' : 'default'
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.2)'
                  }}
                >
                  <Droplet className="w-5 h-5" style={{ color: '#10b981', strokeWidth: 1.5 }} />
                </div>
                <div className="flex-1">
                  <h3
                    style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      letterSpacing: '-0.01em',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {selectedData.shot.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#10b981',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {selectedData.shot.dose}
                  </p>
                </div>
                {onEditShot && (
                  <div
                    className="px-3 py-1.5 rounded-xl"
                    style={{
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      boxShadow: '0 1px 2px rgba(16, 185, 129, 0.15)',
                      fontSize: '0.6875rem',
                      fontWeight: '600',
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Edit
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      color: '#64897a',
                    }}
                  >
                    Time
                  </span>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: '600',
                      color: '#2d5a47',
                    }}
                  >
                    {selectedData.shot.time}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      color: '#64897a',
                    }}
                  >
                    Injection Site
                  </span>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: '600',
                      color: '#2d5a47',
                    }}
                  >
                    {selectedData.shot.site}
                  </span>
                </div>
                {selectedData.shot.notes && (
                  <div className="pt-2 mt-2" style={{ borderTop: '1px solid rgba(168, 230, 207, 0.3)' }}>
                    <p
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        color: '#64897a',
                        lineHeight: '1.4',
                      }}
                    >
                      {selectedData.shot.notes}
                    </p>
                  </div>
                )}
                {selectedData.shot.sideEffects && (
                  <div className="pt-2 mt-2" style={{ borderTop: '1px solid rgba(168, 230, 207, 0.3)' }}>
                    <p
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        color: '#64897a',
                        lineHeight: '1.4',
                      }}
                    >
                      Side Effects: {selectedData.shot.sideEffects.join(', ')}
                    </p>
                    {selectedData.shot.sideEffectNote && (
                      <p
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          color: '#64897a',
                          lineHeight: '1.4',
                        }}
                      >
                        Note: {selectedData.shot.sideEffectNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </button>
          ) : (
            <div
              className="mb-4 p-4 rounded-2xl"
              style={{
                background: 'linear-gradient(145deg, #f8fcfd, #eef6f8)',
                boxShadow: 'inset 2px 2px 4px #dae8ec, inset -1px -1px 3px #ffffff',
              }}
            >
              <div className="flex items-center justify-between">
                <p
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: '#94a3b8',
                    letterSpacing: '-0.01em',
                  }}
                >
                  No shot this day
                </p>
                {onAddShot && (
                  <button
                    onClick={() => onAddShot(selectedData.dateStr)}
                    className="px-3 py-1.5 rounded-xl transition-all active:scale-95"
                    style={{
                      background: 'linear-gradient(145deg, #a8e6cf, #8ed9b3)',
                      boxShadow: '3px 3px 6px #b8d8c8, -2px -2px 4px #c8f0dc',
                      fontSize: '0.6875rem',
                      fontWeight: '600',
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Add Shot
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Health Data */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3
                style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: '#64748b',
                  letterSpacing: '-0.01em',
                }}
              >
                Health Data
              </h3>
              {onEditHealthData && (
                <button
                  onClick={() => onEditHealthData(selectedData.dateStr, selectedData.health)}
                  className="px-3 py-1.5 rounded-xl transition-all active:scale-95"
                  style={{
                    background: 'linear-gradient(145deg, #e0f2f7, #cce8ed)',
                    boxShadow: '3px 3px 6px #c8d8dc, -2px -2px 4px #ffffff',
                    fontSize: '0.6875rem',
                    fontWeight: '600',
                    color: '#4a7585',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {selectedData.health ? 'Edit' : 'Add Data'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Weight */}
              <button
                onClick={() => onEditHealthData && onEditHealthData(selectedData.dateStr, selectedData.health)}
                className="p-3 rounded-xl transition-all active:scale-98"
                style={{
                  background: 'linear-gradient(145deg, #e3f9fc, #cef3f7)',
                  boxShadow: 'inset 2px 2px 4px #c0e0e8, inset -1px -1px 3px #e8fcff',
                  cursor: onEditHealthData ? 'pointer' : 'default'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{
                    background: 'linear-gradient(145deg, #80deea, #5bc9d9)',
                    boxShadow: '2px 2px 4px #a0d0dc, -1px -1px 2px #b8e8f0',
                  }}
                >
                  <Scale className="w-4 h-4" style={{ color: '#ffffff' }} />
                </div>
                <div
                  className="text-center mb-1"
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#1e4a5a',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {selectedData.health?.weight || '—'}
                </div>
                {selectedData.health?.weight && (
                  <div
                    className="text-center"
                    style={{
                      fontSize: '0.625rem',
                      fontWeight: '500',
                      color: '#5a8a9a',
                    }}
                  >
                    {weightUnit}
                  </div>
                )}
                <div
                  className="text-center mt-1"
                  style={{
                    fontSize: '0.625rem',
                    fontWeight: '600',
                    color: '#4a7585',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Weight
                </div>
              </button>

              {/* Calories */}
              <button
                onClick={() => onEditHealthData && onEditHealthData(selectedData.dateStr, selectedData.health)}
                className="p-3 rounded-xl transition-all active:scale-98"
                style={{
                  background: 'linear-gradient(145deg, #fff3e0, #ffe0cc)',
                  boxShadow: 'inset 2px 2px 4px #e8d0b8, inset -1px -1px 3px #fff8f0',
                  cursor: onEditHealthData ? 'pointer' : 'default'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{
                    background: 'linear-gradient(145deg, #ffab91, #ff8a65)',
                    boxShadow: '2px 2px 4px #e0a080, -1px -1px 2px #ffc0a8',
                  }}
                >
                  <Flame className="w-4 h-4" style={{ color: '#ffffff' }} />
                </div>
                <div
                  className="text-center mb-1"
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#5a3520',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {selectedData.health?.calories || '—'}
                </div>
                <div
                  className="text-center mt-1"
                  style={{
                    fontSize: '0.625rem',
                    fontWeight: '600',
                    color: '#8a6050',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Calories
                </div>
              </button>

              {/* Protein */}
              <button
                onClick={() => onEditHealthData && onEditHealthData(selectedData.dateStr, selectedData.health)}
                className="p-3 rounded-xl transition-all active:scale-98"
                style={{
                  background: 'linear-gradient(145deg, #f3e5f5, #e1bee7)',
                  boxShadow: 'inset 2px 2px 4px #d0b8d8, inset -1px -1px 3px #f8f0fc',
                  cursor: onEditHealthData ? 'pointer' : 'default'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{
                    background: 'linear-gradient(145deg, #ce93d8, #ba68c8)',
                    boxShadow: '2px 2px 4px #c080c8, -1px -1px 2px #e0a8e8',
                  }}
                >
                  <Apple className="w-4 h-4" style={{ color: '#ffffff' }} />
                </div>
                <div
                  className="text-center mb-1"
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#4a2050',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {selectedData.health?.protein || '—'}
                </div>
                {selectedData.health?.protein && (
                  <div
                    className="text-center"
                    style={{
                      fontSize: '0.625rem',
                      fontWeight: '500',
                      color: '#7a5080',
                    }}
                  >
                    g
                  </div>
                )}
                <div
                  className="text-center mt-1"
                  style={{
                    fontSize: '0.625rem',
                    fontWeight: '600',
                    color: '#6a4070',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Protein
                </div>
              </button>

              {/* Water */}
              <button
                onClick={() => onEditHealthData && onEditHealthData(selectedData.dateStr, selectedData.health)}
                className="p-3 rounded-xl transition-all active:scale-98"
                style={{
                  background: 'linear-gradient(145deg, #e8f4fd, #d4ebfa)',
                  boxShadow: 'inset 2px 2px 4px #c0dde8, inset -1px -1px 3px #e8f4ff',
                  cursor: onEditHealthData ? 'pointer' : 'default'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{
                    background: 'linear-gradient(145deg, #a5d6f7, #81c9f0)',
                    boxShadow: '2px 2px 4px #b0d0e0, -1px -1px 2px #c8e8f8',
                  }}
                >
                  <Wine className="w-4 h-4" style={{ color: '#ffffff' }} />
                </div>
                <div
                  className="text-center mb-1"
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#1e3a5a',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {selectedData.health?.water || '—'}
                </div>
                {selectedData.health?.water && (
                  <div
                    className="text-center"
                    style={{
                      fontSize: '0.625rem',
                      fontWeight: '500',
                      color: '#5a7a9a',
                    }}
                  >
                    {fluidUnit}
                  </div>
                )}
                <div
                  className="text-center mt-1"
                  style={{
                    fontSize: '0.625rem',
                    fontWeight: '600',
                    color: '#3a5a7a',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Water
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}