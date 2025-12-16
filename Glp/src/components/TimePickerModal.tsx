import { X, ChevronUp, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface TimePickerModalProps {
  selectedTime: string;
  onSelect: (time: string) => void;
  onClose: () => void;
}

export function TimePickerModal({ selectedTime, onSelect, onClose }: TimePickerModalProps) {
  const [hours, minutes] = selectedTime.split(':');
  const [selectedHour, setSelectedHour] = useState(parseInt(hours));
  const [selectedMinute, setSelectedMinute] = useState(parseInt(minutes));
  
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);

  // Scroll to selected values on mount and when values change
  useEffect(() => {
    if (hourRef.current) {
      const itemHeight = 48; // Height of each item
      const scrollPosition = selectedHour * itemHeight;
      hourRef.current.scrollTop = scrollPosition;
    }
  }, [selectedHour]);

  useEffect(() => {
    if (minuteRef.current) {
      const itemHeight = 48;
      const scrollPosition = selectedMinute * itemHeight;
      minuteRef.current.scrollTop = scrollPosition;
    }
  }, [selectedMinute]);

  const handleConfirm = () => {
    const formattedTime = `${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
    onSelect(formattedTime);
  };

  const handleHourScroll = () => {
    if (hourRef.current) {
      const itemHeight = 48;
      const scrollTop = hourRef.current.scrollTop;
      const newHour = Math.round(scrollTop / itemHeight);
      setSelectedHour(Math.max(0, Math.min(23, newHour)));
    }
  };

  const handleMinuteScroll = () => {
    if (minuteRef.current) {
      const itemHeight = 48;
      const scrollTop = minuteRef.current.scrollTop;
      const newMinute = Math.round(scrollTop / itemHeight);
      setSelectedMinute(Math.max(0, Math.min(59, newMinute)));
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
            Select Time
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

        {/* Time Picker */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {/* Hours */}
          <div className="flex-1 relative">
            <label style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#64748b',
              letterSpacing: '-0.01em',
              display: 'block',
              textAlign: 'center',
              marginBottom: '0.75rem'
            }}>
              Hour
            </label>
            
            <div className="relative">
              {/* Up Arrow */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <ChevronUp className="w-5 h-5" style={{ color: '#94a3b8' }} />
              </div>
              
              <div 
                ref={hourRef}
                onScroll={handleHourScroll}
                className="h-40 overflow-y-auto rounded-2xl relative scroll-smooth"
                style={{
                  background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
                  boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.9)',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  scrollSnapType: 'y mandatory'
                }}
              >
                <style>
                  {`
                    div::-webkit-scrollbar {
                      display: none;
                    }
                  `}
                </style>
                {/* Padding spacers for centering */}
                <div style={{ height: '96px' }} />
                
                {[...Array(24)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedHour(i)}
                    className="w-full transition-all"
                    style={{
                      height: '48px',
                      fontSize: '1.5rem',
                      fontWeight: selectedHour === i ? '700' : '500',
                      color: selectedHour === i ? '#1e293b' : '#cbd5e1',
                      letterSpacing: '-0.01em',
                      scrollSnapAlign: 'center'
                    }}
                  >
                    {i.toString().padStart(2, '0')}
                  </button>
                ))}
                
                {/* Padding spacers for centering */}
                <div style={{ height: '96px' }} />
              </div>

              {/* Down Arrow */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <ChevronDown className="w-5 h-5" style={{ color: '#94a3b8' }} />
              </div>
            </div>
          </div>

          {/* Colon Separator */}
          <span style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#cbd5e1',
            marginTop: '1.5rem'
          }}>:</span>

          {/* Minutes */}
          <div className="flex-1 relative">
            <label style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#64748b',
              letterSpacing: '-0.01em',
              display: 'block',
              textAlign: 'center',
              marginBottom: '0.75rem'
            }}>
              Minute
            </label>
            
            <div className="relative">
              {/* Up Arrow */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <ChevronUp className="w-5 h-5" style={{ color: '#94a3b8' }} />
              </div>
              
              <div 
                ref={minuteRef}
                onScroll={handleMinuteScroll}
                className="h-40 overflow-y-auto rounded-2xl relative scroll-smooth"
                style={{
                  background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
                  boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.9)',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  scrollSnapType: 'y mandatory'
                }}
              >
                {/* Padding spacers for centering */}
                <div style={{ height: '96px' }} />
                
                {[...Array(60)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedMinute(i)}
                    className="w-full transition-all"
                    style={{
                      height: '48px',
                      fontSize: '1.5rem',
                      fontWeight: selectedMinute === i ? '700' : '500',
                      color: selectedMinute === i ? '#1e293b' : '#cbd5e1',
                      letterSpacing: '-0.01em',
                      scrollSnapAlign: 'center'
                    }}
                  >
                    {i.toString().padStart(2, '0')}
                  </button>
                ))}
                
                {/* Padding spacers for centering */}
                <div style={{ height: '96px' }} />
              </div>

              {/* Down Arrow */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <ChevronDown className="w-5 h-5" style={{ color: '#94a3b8' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-2xl transition-all active:scale-98"
            style={{
              background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
              boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.9), 2px 2px 8px rgba(0,0,0,0.08)',
              fontSize: '0.9375rem',
              fontWeight: '700',
              color: '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 py-3.5 rounded-2xl transition-all active:scale-98"
            style={{
              background: 'linear-gradient(145deg, #80cbc4, #4db6ac)',
              boxShadow: '4px 4px 10px #c8d8dc, -2px -2px 8px #ffffff, inset 0 2px 0 rgba(255,255,255,0.2)',
              fontSize: '0.9375rem',
              fontWeight: '700',
              color: '#ffffff',
              letterSpacing: '-0.01em'
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
