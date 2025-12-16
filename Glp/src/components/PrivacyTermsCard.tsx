interface PrivacyTermsCardProps {
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
}

export function PrivacyTermsCard({ 
  onPrivacyClick,
  onTermsClick
}: PrivacyTermsCardProps) {
  return (
    <div 
      className="rounded-3xl p-4 flex items-center justify-center gap-3"
      style={{
        background: 'linear-gradient(145deg, #e8f4f8, #deeef5)',
        boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.08), inset -2px -2px 5px rgba(255,255,255,0.9)',
      }}
    >
      <button
        onClick={onPrivacyClick}
        className="transition-all active:opacity-70"
        style={{
          fontSize: '0.75rem',
          fontWeight: '600',
          color: '#64748b',
          letterSpacing: '-0.01em',
        }}
      >
        Privacy Policy
      </button>
      <span style={{
        fontSize: '0.75rem',
        fontWeight: '400',
        color: '#cbd5e1',
      }}>
        •
      </span>
      <button
        onClick={onTermsClick}
        className="transition-all active:opacity-70"
        style={{
          fontSize: '0.75rem',
          fontWeight: '600',
          color: '#64748b',
          letterSpacing: '-0.01em',
        }}
      >
        Terms of Use
      </button>
    </div>
  );
}
