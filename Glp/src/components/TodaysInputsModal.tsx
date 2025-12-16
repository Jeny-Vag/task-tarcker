import { X, Weight, Flame, Beef, Droplet } from "lucide-react";
import { useState } from "react";

interface TodaysInputsModalProps {
  onClose: () => void;
  onSave: (data: {
    weight: string;
    calories: string;
    protein: string;
    water: string;
  }) => void;
  initialData?: {
    weight: string;
    calories: string;
    protein: string;
    water: string;
  };
}

export function TodaysInputsModal({ onClose, onSave, initialData }: TodaysInputsModalProps) {
  const [weight, setWeight] = useState(initialData?.weight || "");
  const [calories, setCalories] = useState(initialData?.calories || "");
  const [protein, setProtein] = useState(initialData?.protein || "");
  const [water, setWater] = useState(initialData?.water || "");

  const handleSave = () => {
    onSave({ weight, calories, protein, water });
  };

  // Format today's date
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { 
    weekday: 'long',
    month: 'short', 
    day: 'numeric'
  });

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
        className="w-full max-w-sm rounded-2xl p-6"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), 0 10px 15px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.02em',
              marginBottom: '0.25rem'
            }}>
              Today
            </h2>
            <p style={{
              fontSize: '0.8125rem',
              fontWeight: '500',
              color: '#64748b',
              letterSpacing: '-0.01em'
            }}>
              {formattedDate}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{
              background: '#f8fafc',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <X className="w-5 h-5" style={{ color: '#64748b', strokeWidth: 1.5 }} />
          </button>
        </div>

        {/* Input Fields */}
        <div className="space-y-4 mb-6 mt-6">
          {/* Weight */}
          <div>
            <label className="flex items-center gap-2 mb-2">
              <div 
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(6, 182, 212, 0.15)',
                  border: '1px solid rgba(6, 182, 212, 0.2)'
                }}
              >
                <Weight className="w-4 h-4" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
              </div>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#1f2937',
                letterSpacing: '-0.01em'
              }}>
                Weight
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Enter weight"
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{
                  background: '#f8fafc',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  color: '#1f2937',
                  letterSpacing: '-0.01em'
                }}
              />
              <span style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#94a3b8',
                letterSpacing: '-0.01em'
              }}>
                kg
              </span>
            </div>
          </div>

          {/* Calories */}
          <div>
            <label className="flex items-center gap-2 mb-2">
              <div 
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(245, 158, 11, 0.15)',
                  border: '1px solid rgba(245, 158, 11, 0.2)'
                }}
              >
                <Flame className="w-4 h-4" style={{ color: '#f59e0b', strokeWidth: 1.5 }} />
              </div>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#1f2937',
                letterSpacing: '-0.01em'
              }}>
                Calories
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="Enter calories"
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{
                  background: '#f8fafc',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  color: '#1f2937',
                  letterSpacing: '-0.01em'
                }}
              />
              <span style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#94a3b8',
                letterSpacing: '-0.01em'
              }}>
                kcal
              </span>
            </div>
          </div>

          {/* Protein */}
          <div>
            <label className="flex items-center gap-2 mb-2">
              <div 
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}
              >
                <Beef className="w-4 h-4" style={{ color: '#10b981', strokeWidth: 1.5 }} />
              </div>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#1f2937',
                letterSpacing: '-0.01em'
              }}>
                Protein
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                placeholder="Enter protein"
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{
                  background: '#f8fafc',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  color: '#1f2937',
                  letterSpacing: '-0.01em'
                }}
              />
              <span style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#94a3b8',
                letterSpacing: '-0.01em'
              }}>
                g
              </span>
            </div>
          </div>

          {/* Water */}
          <div>
            <label className="flex items-center gap-2 mb-2">
              <div 
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(59, 130, 246, 0.15)',
                  border: '1px solid rgba(59, 130, 246, 0.2)'
                }}
              >
                <Droplet className="w-4 h-4" style={{ color: '#3b82f6', strokeWidth: 1.5 }} />
              </div>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#1f2937',
                letterSpacing: '-0.01em'
              }}>
                Water
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={water}
                onChange={(e) => setWater(e.target.value)}
                placeholder="Enter water intake"
                className="w-full px-4 py-3 rounded-xl focus:outline-none"
                style={{
                  background: '#f8fafc',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  fontSize: '0.9375rem',
                  fontWeight: '500',
                  color: '#1f2937',
                  letterSpacing: '-0.01em'
                }}
              />
              <span style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.875rem',
                fontWeight: '400',
                color: '#94a3b8',
                letterSpacing: '-0.01em'
              }}>
                ml
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-xl transition-all active:scale-98"
            style={{
              background: '#f8fafc',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
              fontSize: '0.9375rem',
              fontWeight: '500',
              color: '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3.5 rounded-xl transition-all active:scale-98"
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              boxShadow: '0 1px 3px rgba(16, 185, 129, 0.2)',
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#10b981',
              letterSpacing: '-0.01em'
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
