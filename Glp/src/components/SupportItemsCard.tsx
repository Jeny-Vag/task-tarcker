import { HelpCircle, MessageCircle, Star, ChevronRight } from "lucide-react";

interface SupportItemsCardProps {
  onFaqClick?: () => void;
  onContactClick?: () => void;
  onRateClick?: () => void;
}

export function SupportItemsCard({ 
  onFaqClick,
  onContactClick,
  onRateClick
}: SupportItemsCardProps) {
  const items = [
    {
      icon: HelpCircle,
      label: "FAQ",
      color: "#64b5f6",
      onClick: onFaqClick,
    },
    {
      icon: MessageCircle,
      label: "Contact Support",
      color: "#81c784",
      onClick: onContactClick,
    },
    {
      icon: Star,
      label: "Rate App",
      color: "#ffb74d",
      onClick: onRateClick,
    },
  ];

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.label}
            onClick={item.onClick}
            className="w-full flex items-center justify-between p-4 rounded-3xl transition-all active:scale-98"
            style={{
              background: 'linear-gradient(145deg, #ffffff, #f5fafa)',
              boxShadow: '6px 6px 12px #c8d8dc, -4px -4px 10px #ffffff',
            }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(145deg, ${item.color}, ${item.color}dd)`,
                  boxShadow: '2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff',
                }}
              >
                <Icon className="w-4 h-4" style={{ color: '#ffffff' }} />
              </div>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#334155',
                letterSpacing: '-0.01em',
              }}>
                {item.label}
              </span>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: '#94a3b8' }} />
          </button>
        );
      })}
    </div>
  );
}
