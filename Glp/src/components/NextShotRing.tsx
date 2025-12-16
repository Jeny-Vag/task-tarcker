import { Calendar, Clock, Plus } from "lucide-react";
import { useEffect, useState } from "react";

interface NextShotRingProps {
  onAddShotClick?: () => void;
  lastShotDate: Date | null;
  daysBetweenShots: number;
}

export function NextShotRing({ onAddShotClick, lastShotDate, daysBetweenShots }: NextShotRingProps) {
  const [timeRemaining, setTimeRemaining] = useState("--");
  const [progress, setProgress] = useState(0);
  const [nextShotDate, setNextShotDate] = useState("--");

  useEffect(() => {
    const calculateNextShot = () => {
      if (!lastShotDate) {
        setNextShotDate("--");
        setTimeRemaining("No shots yet");
        setProgress(0);
        return;
      }

      // Calculate next shot date
      const nextDate = new Date(lastShotDate);
      nextDate.setDate(nextDate.getDate() + daysBetweenShots);
      
      // Format next shot date
      setNextShotDate(nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));

      // Calculate time remaining
      const now = new Date();
      const totalMs = nextDate.getTime() - lastShotDate.getTime();
      const elapsedMs = now.getTime() - lastShotDate.getTime();
      const remainingMs = nextDate.getTime() - now.getTime();

      // Calculate progress (how much time has passed)
      const progressPercent = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
      setProgress(progressPercent);

      // Format time remaining
      if (remainingMs <= 0) {
        setTimeRemaining("Due now");
      } else {
        const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
        const hours = Math.floor((remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        if (days > 0) {
          setTimeRemaining(`${days}d ${hours}h`);
        } else if (hours > 0) {
          const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
          setTimeRemaining(`${hours}h ${minutes}m`);
        } else {
          const minutes = Math.floor(remainingMs / (1000 * 60));
          setTimeRemaining(`${minutes}m`);
        }
      }
    };

    calculateNextShot();
    const interval = setInterval(calculateNextShot, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [lastShotDate, daysBetweenShots]);

  return (
    <div>
      {/* Header */}
      <h2 style={{
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#1f2937',
        letterSpacing: '-0.01em',
        margin: 0,
        marginBottom: '0.75rem'
      }}>
        Next Shot
      </h2>

      {/* Card */}
      <div 
        className="p-4 rounded-2xl flex flex-col items-center"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        {/* Progress Ring */}
        <div className="relative mb-4">
          {/* Outer ring */}
          <svg className="w-36 h-36 transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="50%"
              cy="50%"
              r="64"
              fill="none"
              stroke="#f0f9ff"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="50%"
              cy="50%"
              r="64"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 64}`}
              strokeDashoffset={`${2 * Math.PI * 64 * (1 - progress / 100)}`}
              style={{
                transition: 'stroke-dashoffset 1s ease-in-out',
              }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center content */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="flex flex-col items-center justify-center">
              {/* Clock icon */}
              <div 
                className="w-9 h-9 rounded-full flex items-center justify-center mb-2"
                style={{
                  background: 'rgba(6, 182, 212, 0.15)',
                  border: '1px solid rgba(6, 182, 212, 0.2)'
                }}
              >
                <Clock className="w-5 h-5" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
              </div>

              {/* "Next shot in" text */}
              <div style={{
                fontSize: '0.625rem',
                fontWeight: '500',
                color: '#64748b',
                letterSpacing: '-0.01em',
                marginBottom: '0.25rem'
              }}>
                {lastShotDate ? 'Next shot in' : ''}
              </div>

              {/* Time remaining */}
              <div style={{
                fontSize: lastShotDate ? '1.125rem' : '0.625rem',
                fontWeight: '600',
                color: '#10b981',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                maxWidth: '100px',
                lineHeight: '1.2'
              }}>
                {timeRemaining}
              </div>
            </div>
          </div>
        </div>

        {/* Date badge */}
        <div 
          className="px-3 py-1.5 rounded-xl flex items-center gap-1.5 mb-4"
          style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.15)'
          }}
        >
          <Calendar className="w-3 h-3" style={{ color: '#10b981', strokeWidth: 1.5 }} />
          <span style={{
            fontSize: '0.6875rem',
            fontWeight: '500',
            color: '#10b981',
            letterSpacing: '-0.01em'
          }}>
            {nextShotDate}
          </span>
        </div>

        {/* Quick action button */}
        <button 
          onClick={onAddShotClick}
          className="px-4 py-2 rounded-2xl transition-all duration-300 active:scale-95 flex items-center gap-1.5"
          style={{
            background: 'rgba(6, 182, 212, 0.08)',
            border: '1px solid rgba(6, 182, 212, 0.15)',
            color: '#0891b2',
            fontWeight: '500',
            fontSize: '0.8125rem',
            letterSpacing: '-0.01em'
          }}
        >
          <Plus className="w-4 h-4" style={{ strokeWidth: 2 }} />
          <span>Log Shot Early</span>
        </button>
      </div>
    </div>
  );
}
