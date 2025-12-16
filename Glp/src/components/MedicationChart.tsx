import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info, Calendar } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TimeRange, CustomDateRange } from '../lib/types';
import { EstimatedLevelSeries } from '../lib/estimatedLevelModel';
import { DatePickerModal } from './DatePickerModal';
import { ShotData } from './ShotHistoryCard';

interface MedicationChartProps {
  estimatedLevelSeries: EstimatedLevelSeries | null;
  selectedTimeRange?: TimeRange;
  onTimeRangeChange?: (range: TimeRange) => void;
  customDateRange?: CustomDateRange;
  onCustomDateRangeChange?: (range: CustomDateRange) => void;
  onInfoClick?: () => void;
  shots?: ShotData[];
}

const periods: TimeRange[] = ["1W", "1M", "3M", "6M", "1Y", "Custom"];

// Format date for tooltip
function formatDateForTooltip(timestamp: number): string {
  const date = new Date(timestamp);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

// Custom tooltip component
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length > 0) {
    const data = payload[0]?.payload;
    const payloadData = payload[0];
    
    // Try multiple ways to get the value
    const levelValue = payloadData?.value ?? payloadData?.payload?.level ?? data?.level ?? data?.y ?? 0;
    const timestamp = data?.t ?? data?.timestamp ?? label ?? Date.now();
    
    if (levelValue === undefined || levelValue === null) {
      return null;
    }
    
    const level = typeof levelValue === 'number' ? levelValue.toFixed(2) : '0.00';
    
    // Format timestamp - could be a number (epoch) or date string
    let formattedDate = '';
    try {
      if (typeof timestamp === 'number') {
        formattedDate = formatDateForTooltip(timestamp);
      } else if (typeof timestamp === 'string') {
        formattedDate = formatDateForTooltip(new Date(timestamp).getTime());
      } else {
        formattedDate = formatDateForTooltip(Date.now());
      }
    } catch (e) {
      formattedDate = 'Date';
    }
    
    return (
      <div style={{
        background: '#ffffff',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        padding: '12px 16px',
        fontSize: '0.875rem',
        minWidth: '140px',
        zIndex: 1000,
      }}>
        <p style={{ 
          margin: '0 0 6px 0',
          fontWeight: '600',
          color: '#1f2937',
          fontSize: '0.8125rem'
        }}>
          {formattedDate}
        </p>
        <p style={{ 
          margin: 0,
          color: '#06b6d4',
          fontWeight: '600',
          fontSize: '0.9375rem'
        }}>
          {level} mg
        </p>
      </div>
    );
  }
  return null;
}

export function MedicationChart({ 
  estimatedLevelSeries, 
  selectedTimeRange = "1M",
  onTimeRangeChange,
  customDateRange,
  onCustomDateRangeChange,
  onInfoClick,
  shots = []
}: MedicationChartProps) {
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  
  // Initialize custom range if not provided
  const defaultCustomRange: CustomDateRange = useMemo(() => {
    if (customDateRange) return customDateRange;
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 15); // Default: 15 days ago
    return { start, end: now };
  }, [customDateRange]);
  
  const [localCustomRange, setLocalCustomRange] = useState<CustomDateRange>(defaultCustomRange);
  
  // Update local range when prop changes
  useMemo(() => {
    if (customDateRange) {
      setLocalCustomRange(customDateRange);
    }
  }, [customDateRange]);
  
  const handlePeriodChange = (period: TimeRange) => {
    if (onTimeRangeChange) {
      onTimeRangeChange(period);
    }
  };
  
  const handleStartDateSelect = (date: Date) => {
    // Ensure start date is not after end date
    const endDate = localCustomRange.end > date ? localCustomRange.end : new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000);
    const newRange = { start: date, end: endDate };
    setLocalCustomRange(newRange);
    if (onCustomDateRangeChange) {
      onCustomDateRangeChange(newRange);
    }
    setShowStartDatePicker(false);
  };
  
  const handleEndDateSelect = (date: Date) => {
    // Ensure end date is not before start date
    const startDate = localCustomRange.start < date ? localCustomRange.start : new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000);
    const newRange = { start: startDate, end: date };
    setLocalCustomRange(newRange);
    if (onCustomDateRangeChange) {
      onCustomDateRangeChange(newRange);
    }
    setShowEndDatePicker(false);
  };
  
  const formatDateShort = (date: Date): string => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Transform series data for chart
  const chartData = useMemo(() => {
    try {
      if (!estimatedLevelSeries || !estimatedLevelSeries.points || estimatedLevelSeries.points.length === 0) {
        return [];
      }

      return estimatedLevelSeries.points.map(point => {
        try {
          return {
            t: point.t,
            timestamp: point.t,
            level: point.y || 0,
            // Format for X-axis display
            date: new Date(point.t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          };
        } catch (e) {
          console.error('Error processing point:', e, point);
          return null;
        }
      }).filter((item): item is NonNullable<typeof item> => item !== null);
    } catch (error) {
      console.error('Error transforming chart data:', error);
      return [];
    }
  }, [estimatedLevelSeries]);

  const hasData = chartData.length > 0;

  return (
    <div className="px-3 pb-4">
      <div>
        {/* Header with period selector and info icon */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
              margin: 0,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              Estimated Medication Level
            </h2>
            {onInfoClick && (
              <button
                onClick={onInfoClick}
                className="p-1 rounded-lg transition-all hover:bg-gray-100 active:scale-95 flex-shrink-0"
                style={{ color: '#64748b' }}
                aria-label="About estimated levels"
              >
                <Info className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Period Selector */}
          <div 
            className="flex gap-1 p-1 rounded-2xl"
            style={{
              background: '#f8fafc',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => handlePeriodChange(period)}
                className="px-2.5 py-1 rounded-xl transition-all duration-300"
                style={
                  selectedTimeRange === period
                    ? {
                        background: 'rgba(6, 182, 212, 0.1)',
                        border: '1px solid rgba(6, 182, 212, 0.2)',
                        color: '#0891b2',
                        fontWeight: '500',
                        fontSize: '0.75rem',
                        letterSpacing: '-0.01em'
                      }
                    : {
                        background: 'transparent',
                        color: '#94a3b8',
                        fontWeight: '400',
                        fontSize: '0.75rem',
                        letterSpacing: '-0.01em'
                      }
                }
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Date Range Selector */}
        {selectedTimeRange === "Custom" && (
          <div className="mb-3 flex gap-2">
            <button
              onClick={() => setShowStartDatePicker(true)}
              className="flex-1 p-3 rounded-2xl transition-all active:scale-98 flex items-center justify-center gap-2"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <Calendar className="w-4 h-4" style={{ color: '#64748b' }} />
              <span style={{
                fontSize: '0.8125rem',
                fontWeight: '500',
                color: '#1f2937'
              }}>
                {formatDateShort(localCustomRange.start)}
              </span>
            </button>
            <div className="flex items-center px-2">
              <span style={{
                fontSize: '0.75rem',
                color: '#94a3b8',
                fontWeight: '500'
              }}>
                to
              </span>
            </div>
            <button
              onClick={() => setShowEndDatePicker(true)}
              className="flex-1 p-3 rounded-2xl transition-all active:scale-98 flex items-center justify-center gap-2"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <Calendar className="w-4 h-4" style={{ color: '#64748b' }} />
              <span style={{
                fontSize: '0.8125rem',
                fontWeight: '500',
                color: '#1f2937'
              }}>
                {formatDateShort(localCustomRange.end)}
              </span>
            </button>
          </div>
        )}

        {/* Chart Container */}
        <div 
          className="p-3 rounded-2xl relative"
          style={{
            background: '#FFFFFF',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          {/* Y-axis Label as separate element */}
          <div
            style={{
              position: 'absolute',
              left: '8px',
              top: '50%',
              transform: 'translateY(-50%) rotate(-90deg)',
              transformOrigin: 'center',
              fontSize: '0.65rem',
              color: '#94a3b8',
              fontWeight: '400',
              whiteSpace: 'nowrap',
              zIndex: 1,
              pointerEvents: 'none'
            }}
          >
            Est. Level (mg)
          </div>
          {!hasData ? (
            <div style={{
              height: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#94a3b8',
              fontSize: '0.875rem',
            }}>
              No shots recorded yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData} margin={{ left: 50, right: 10, top: 5, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8"
                  style={{ fontSize: '0.75rem', fontWeight: '400' }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  stroke="#94a3b8"
                  style={{ fontSize: '0.75rem', fontWeight: '400' }}
                  width={50}
                />
                <Tooltip 
                  content={<CustomTooltip />}
                  cursor={{ stroke: '#06b6d4', strokeWidth: 1, strokeDasharray: '3 3', opacity: 0.5 }}
                  allowEscapeViewBox={{ x: false, y: true }}
                  position={{ x: 'auto', y: 'auto' }}
                />
                <Area
                  type="monotone"
                  dataKey="level"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#colorLevel)"
                  dot={false}
                  activeDot={{ 
                    r: 5, 
                    fill: '#06b6d4',
                    stroke: '#ffffff',
                    strokeWidth: 2,
                    style: { filter: 'drop-shadow(0 2px 4px rgba(6, 182, 212, 0.3))' }
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Date Pickers */}
        {showStartDatePicker && (
          <DatePickerModal
            selectedDate={localCustomRange.start}
            onSelect={handleStartDateSelect}
            onClose={() => setShowStartDatePicker(false)}
            shots={shots}
          />
        )}
        {showEndDatePicker && (
          <DatePickerModal
            selectedDate={localCustomRange.end}
            onSelect={handleEndDateSelect}
            onClose={() => setShowEndDatePicker(false)}
            shots={shots}
          />
        )}
      </div>
    </div>
  );
}
