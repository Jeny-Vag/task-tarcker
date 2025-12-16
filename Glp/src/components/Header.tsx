import { Plus } from "lucide-react";

interface HeaderProps {
  onAddShotClick?: () => void;
}

export function Header({ onAddShotClick }: HeaderProps) {
  return (
    <header className="px-3 py-3">
      <div className="flex items-center justify-between">
        {/* Logo/Title */}
        <h1 style={{
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.02em',
          fontSize: '1.125rem'
        }}>
          MedTracker
        </h1>

        {/* Add Shot Button */}
        <button
          onClick={onAddShotClick}
          className="px-3 py-2 rounded-2xl transition-all duration-300 active:scale-95 flex items-center gap-1.5"
          style={{
            background: 'rgba(6, 182, 212, 0.08)',
            boxShadow: '0 1px 3px rgba(6, 182, 212, 0.15)',
            border: '1px solid rgba(6, 182, 212, 0.15)',
            color: '#0891b2',
            fontWeight: '500',
            fontSize: '0.8125rem',
            letterSpacing: '-0.01em'
          }}
        >
          <Plus className="w-4 h-4" style={{ strokeWidth: 2 }} />
          <span>Add Shot</span>
        </button>
      </div>
    </header>
  );
}