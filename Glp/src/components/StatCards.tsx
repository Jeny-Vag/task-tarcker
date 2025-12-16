import { TrendingUp, Calendar, Activity } from "lucide-react";

interface StatCardsProps {
  shotsTaken: number;
  lastDose: string;
  lastDoseDate: Date | null;
  estimatedLevel?: number | null; // Normalized 0-100, or null if no shots
}

export function StatCards({ shotsTaken, lastDose, lastDoseDate, estimatedLevel }: StatCardsProps) {
  // Calculate "X days ago" text
  const getDaysAgo = () => {
    if (!lastDoseDate) return "No shots yet";
    
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastDoseDate.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };

  // Format estimated level (in mg)
  const getEstimatedLevelDisplay = () => {
    if (estimatedLevel === null || estimatedLevel === undefined || estimatedLevel === 0) {
      return { value: "--", subtext: "No shots yet" };
    }
    // Round to 1 decimal place for display
    const value = Math.round(estimatedLevel * 10) / 10;
    return {
      value: `${value} mg`,
      subtext: "Estimated"
    };
  };

  const estLevelDisplay = getEstimatedLevelDisplay();

  const stats = [
    {
      icon: TrendingUp,
      label: "Shots Taken",
      value: shotsTaken.toString(),
      subtext: shotsTaken > 0 ? `+${Math.min(shotsTaken, 2)} this week` : "",
      color: "#06b6d4",
    },
    {
      icon: Calendar,
      label: "Last Dose",
      value: lastDose || "--",
      subtext: getDaysAgo(),
      color: "#10b981",
    },
    {
      icon: Activity,
      label: "Est. Level",
      value: estLevelDisplay.value,
      subtext: estLevelDisplay.subtext,
      color: "#3b82f6",
    },
  ];

  return (
    <div className="px-3 pb-4">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-3 rounded-2xl transition-all duration-300 active:scale-95"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            {/* Icon */}
            <div 
              className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3"
              style={{
                background: `${stat.color}10`,
                border: `1px solid ${stat.color}20`
              }}
            >
              <stat.icon className="w-5 h-5" style={{ color: stat.color, strokeWidth: 1.5 }} />
            </div>

            {/* Label */}
            <div className="mb-1" style={{
              fontSize: '0.6875rem',
              fontWeight: '500',
              color: '#64748b',
              letterSpacing: '-0.01em'
            }}>
              {stat.label}
            </div>

            {/* Value */}
            <div className="mb-1" style={{ 
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.02em'
            }}>
              {stat.value}
            </div>

            {/* Subtext */}
            <div style={{
              fontSize: '0.6875rem',
              fontWeight: '400',
              color: '#94a3b8',
              letterSpacing: '-0.01em'
            }}>
              {stat.subtext}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
