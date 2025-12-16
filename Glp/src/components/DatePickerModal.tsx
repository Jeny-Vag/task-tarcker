import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { ShotData } from "./ShotHistoryCard";

interface DatePickerModalProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
  onClose: () => void;
  shots?: ShotData[];
}

export function DatePickerModal({ selectedDate, onSelect, onClose, shots = [] }: DatePickerModalProps) {
  const today = new Date();
  // Use state to track displayed month/year (can differ from selectedDate)
  // Initialize with selectedDate's month/year
  const [displayMonth, setDisplayMonth] = useState(() => selectedDate.getMonth());
  const [displayYear, setDisplayYear] = useState(() => selectedDate.getFullYear());
  
  // Update display when selectedDate changes (e.g., when switching between start/end pickers)
  useEffect(() => {
    setDisplayMonth(selectedDate.getMonth());
    setDisplayYear(selectedDate.getFullYear());
  }, [selectedDate]);
  
  const currentMonth = displayMonth;
  const currentYear = displayYear;
  
  // Create a Set of dates (YYYY-MM-DD) that have shots for quick lookup
  const shotDates = useMemo(() => {
    const dates = new Set<string>();
    shots.forEach(shot => {
      const year = shot.date.getFullYear();
      const month = shot.date.getMonth();
      const day = shot.date.getDate();
      dates.add(`${year}-${month}-${day}`);
    });
    return dates;
  }, [shots]);
  
  // Helper function to check if a date has shots
  const hasShots = (year: number, month: number, day: number): boolean => {
    return shotDates.has(`${year}-${month}-${day}`);
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  const days = [];
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  // Add the days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const handleDayClick = (day: number) => {
    const newDate = new Date(currentYear, currentMonth, day);
    onSelect(newDate);
  };

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setDisplayMonth(11);
      setDisplayYear(currentYear - 1);
    } else {
      setDisplayMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setDisplayMonth(0);
      setDisplayYear(currentYear + 1);
    } else {
      setDisplayMonth(currentMonth + 1);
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
          <div className="flex items-center gap-3">
            <button
              onClick={handlePreviousMonth}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
              style={{
                background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
                boxShadow: '3px 3px 6px #d1dfe3, -3px -3px 6px #ffffff',
              }}
            >
              <ChevronLeft className="w-5 h-5" style={{ color: '#64748b' }} />
            </button>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1e293b',
              letterSpacing: '-0.02em',
              minWidth: '140px',
              textAlign: 'center'
            }}>
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={handleNextMonth}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
              style={{
                background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
                boxShadow: '3px 3px 6px #d1dfe3, -3px -3px 6px #ffffff',
              }}
            >
              <ChevronRight className="w-5 h-5" style={{ color: '#64748b' }} />
            </button>
          </div>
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

        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
            <div 
              key={day} 
              className="text-center py-2"
              style={{
                fontSize: '0.8125rem',
                fontWeight: '600',
                color: '#64748b',
                letterSpacing: '-0.01em'
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2 mb-6">
          {days.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} />;
            }

            // Check if this day is selected (only highlight if it's in the currently displayed month)
            const isSelected = day === selectedDate.getDate() && 
                             currentMonth === selectedDate.getMonth() && 
                             currentYear === selectedDate.getFullYear();
            const isToday = day === today.getDate() && 
                           currentMonth === today.getMonth() && 
                           currentYear === today.getFullYear();
            const dayHasShots = hasShots(currentYear, currentMonth, day);

            return (
              <button
                key={day}
                onClick={() => handleDayClick(day)}
                className="aspect-square rounded-2xl flex flex-col items-center justify-center transition-all active:scale-95 relative"
                style={isSelected ? {
                  background: 'linear-gradient(145deg, #80cbc4, #4db6ac)',
                  boxShadow: '4px 4px 10px #c8d8dc, -2px -2px 8px #ffffff, inset 0 2px 0 rgba(255,255,255,0.2)',
                  fontSize: '0.9375rem',
                  fontWeight: '700',
                  color: '#ffffff',
                  letterSpacing: '-0.01em'
                } : {
                  background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
                  boxShadow: '3px 3px 6px #d1dfe3, -3px -3px 6px #ffffff',
                  fontSize: '0.9375rem',
                  fontWeight: '600',
                  color: '#1e293b',
                  letterSpacing: '-0.01em',
                  ...(isToday ? { border: '2px solid #4db6ac' } : {})
                }}
              >
                <span>{day}</span>
                {dayHasShots && !isSelected && (
                  <div
                    style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: '#06b6d4',
                      marginTop: '2px',
                      boxShadow: '0 0 2px rgba(6, 182, 212, 0.5)'
                    }}
                  />
                )}
                {dayHasShots && isSelected && (
                  <div
                    style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: '#ffffff',
                      marginTop: '2px',
                      boxShadow: '0 0 2px rgba(255, 255, 255, 0.8)'
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Select Today Button */}
        <button
          onClick={() => onSelect(new Date())}
          className="w-full py-3.5 rounded-2xl transition-all active:scale-98"
          style={{
            background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
            boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.9), 2px 2px 8px rgba(0,0,0,0.08)',
            fontSize: '0.9375rem',
            fontWeight: '700',
            color: '#14b8a6',
            letterSpacing: '-0.01em'
          }}
        >
          Today
        </button>
      </div>
    </div>
  );
}
