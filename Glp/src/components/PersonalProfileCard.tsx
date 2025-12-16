import { ChevronRight } from "lucide-react";
import { useState } from "react";

type Sex = "Male" | "Female" | "Other";

interface PersonalProfileCardProps {
  sex?: Sex;
  birthYear?: string;
  onSexChange: (sex: Sex) => void;
  onBirthYearClick: () => void;
}

export function PersonalProfileCard({ 
  sex = "Male", 
  birthYear = "1990",
  onSexChange,
  onBirthYearClick
}: PersonalProfileCardProps) {
  return (
    <div 
      className="rounded-2xl p-5"
      style={{
        background: '#FFFFFF',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(0, 0, 0, 0.06)'
      }}
    >
      {/* Sex Selector */}
      <div className="mb-5">
        <label style={{
          fontSize: '0.75rem',
          fontWeight: '500',
          color: '#64748b',
          letterSpacing: '-0.01em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          Sex
        </label>
        <div 
          className="flex gap-2 p-1 rounded-xl"
          style={{
            background: '#f8fafc',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          <button
            onClick={() => onSexChange("Male")}
            className="flex-1 py-2.5 rounded-lg transition-all"
            style={{
              background: sex === "Male" ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
              boxShadow: sex === "Male" ? '0 1px 2px rgba(6, 182, 212, 0.15)' : 'none',
              border: sex === "Male" ? '1px solid rgba(6, 182, 212, 0.2)' : '1px solid transparent',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: sex === "Male" ? '#0891b2' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            Male
          </button>
          <button
            onClick={() => onSexChange("Female")}
            className="flex-1 py-2.5 rounded-lg transition-all"
            style={{
              background: sex === "Female" ? 'rgba(236, 72, 153, 0.15)' : 'transparent',
              boxShadow: sex === "Female" ? '0 1px 2px rgba(236, 72, 153, 0.15)' : 'none',
              border: sex === "Female" ? '1px solid rgba(236, 72, 153, 0.2)' : '1px solid transparent',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: sex === "Female" ? '#ec4899' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            Female
          </button>
          <button
            onClick={() => onSexChange("Other")}
            className="flex-1 py-2.5 rounded-lg transition-all"
            style={{
              background: sex === "Other" ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
              boxShadow: sex === "Other" ? '0 1px 2px rgba(16, 185, 129, 0.15)' : 'none',
              border: sex === "Other" ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid transparent',
              fontSize: '0.875rem',
              fontWeight: '700',
              color: sex === "Other" ? '#ffffff' : '#64748b',
              letterSpacing: '-0.01em'
            }}
          >
            Other
          </button>
        </div>
      </div>

      {/* Birth Year Selector */}
      <div>
        <label style={{
          fontSize: '0.75rem',
          fontWeight: '600',
          color: '#64748b',
          letterSpacing: '-0.01em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          Birth Year
        </label>
        <button 
          onClick={onBirthYearClick}
          className="w-full flex items-center justify-between p-4 rounded-2xl transition-all active:scale-98"
          style={{
            background: 'linear-gradient(145deg, #f8fbfc, #eef5f7)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.04), inset -2px -2px 4px rgba(255,255,255,0.9)',
          }}
        >
          <span style={{
            fontSize: '0.9375rem',
            fontWeight: '600',
            color: '#1e293b',
            letterSpacing: '-0.01em'
          }}>
            {birthYear}
          </span>
          <ChevronRight className="w-5 h-5" style={{ color: '#94a3b8' }} />
        </button>
      </div>
    </div>
  );
}
