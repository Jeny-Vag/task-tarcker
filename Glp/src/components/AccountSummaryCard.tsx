import { User, Edit2 } from "lucide-react";

interface AccountSummaryCardProps {
  userName?: string;
  userEmail?: string;
  onEdit: () => void;
}

export function AccountSummaryCard({ 
  userName = "Alex Morgan", 
  userEmail = "alex.morgan@email.com",
  onEdit 
}: AccountSummaryCardProps) {
  return (
    <div 
      className="rounded-2xl p-5"
      style={{
        background: '#FFFFFF',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(0, 0, 0, 0.06)'
      }}
    >
      <div className="flex items-center justify-between">
        {/* Avatar and Info */}
        <div className="flex items-center gap-4">
          {/* Avatar Circle */}
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.2)'
            }}
            onClick={onEdit}
          >
            <User className="w-6 h-6" style={{ color: '#10b981', strokeWidth: 1.5 }} />
          </div>

          {/* Name and Email */}
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.02em',
              marginBottom: '0.25rem'
            }}>
              {userName}
            </h3>
            <p style={{
              fontSize: '0.8125rem',
              fontWeight: '400',
              color: '#64748b',
              letterSpacing: '-0.01em'
            }}>
              {userEmail}
            </p>
          </div>
        </div>

        {/* Edit Button */}
        <button
          onClick={onEdit}
          className="w-11 h-11 rounded-xl flex items-center justify-center transition-all active:scale-95"
          style={{
            background: 'rgba(6, 182, 212, 0.15)',
            border: '1px solid rgba(6, 182, 212, 0.2)',
            boxShadow: '0 1px 2px rgba(6, 182, 212, 0.15)'
          }}
        >
          <Edit2 className="w-4.5 h-4.5" style={{ color: '#06b6d4', strokeWidth: 1.5 }} />
        </button>
      </div>
    </div>
  );
}
