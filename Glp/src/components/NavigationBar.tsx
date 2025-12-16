import { Home, Syringe, TrendingUp, Calendar, Settings } from "lucide-react";

interface NavigationBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function NavigationBar({ activeTab, setActiveTab }: NavigationBarProps) {

  const tabs = [
    {
      icon: Home,
      label: "Summary",
      color: "#06b6d4",
      glowColor: "rgba(6, 182, 212, 0.25)",
    },
    {
      icon: Syringe,
      label: "Shots",
      color: "#10b981",
      glowColor: "rgba(16, 185, 129, 0.25)",
    },
    {
      icon: TrendingUp,
      label: "Results",
      color: "#3b82f6",
      glowColor: "rgba(59, 130, 246, 0.25)",
    },
    {
      icon: Calendar,
      label: "Calendar",
      color: "#f59e0b",
      glowColor: "rgba(245, 158, 11, 0.25)",
    },
    {
      icon: Settings,
      label: "Settings",
      color: "#8b5cf6",
      glowColor: "rgba(139, 92, 246, 0.25)",
    },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 px-5 pt-1 pointer-events-none"
      style={{
        background: 'transparent',
        paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
      }}
    >
      <div className="max-w-md mx-auto pointer-events-auto">
        {/* Glass Navigation Container */}
        <div 
          className="rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: `
              0 8px 32px rgba(0, 0, 0, 0.06),
              0 2px 8px rgba(0, 0, 0, 0.04),
              inset 0 1px 0 rgba(255, 255, 255, 0.8),
              inset 0 -1px 0 rgba(0, 0, 0, 0.02)
            `,
            border: '1px solid rgba(255, 255, 255, 0.5)',
          }}
        >
          {/* Inner Glass Effect Layer */}
          <div 
            className="px-3 py-2"
            style={{
              background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.05))',
            }}
          >
            <div className="grid grid-cols-5 gap-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.label;
                
                return (
                  <button
                    key={tab.label}
                    onClick={() => setActiveTab(tab.label)}
                    className="relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-2xl transition-all duration-300 active:scale-95"
                    style={{
                      background: 'transparent',
                    }}
                  >
                    {/* Active Glow Background */}
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: `radial-gradient(circle at center, ${tab.glowColor}, transparent 70%)`,
                          opacity: 0.6,
                        }}
                      />
                    )}

                    {/* Icon Container with Glass Effect */}
                    <div 
                      className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isActive 
                          ? 'rgba(255, 255, 255, 0.95)'
                          : 'rgba(255, 255, 255, 0.4)',
                        backdropFilter: isActive ? 'blur(12px)' : 'blur(8px)',
                        WebkitBackdropFilter: isActive ? 'blur(12px)' : 'blur(8px)',
                        boxShadow: isActive 
                          ? `
                              0 4px 16px ${tab.glowColor},
                              0 2px 8px rgba(0, 0, 0, 0.04),
                              inset 0 1px 0 rgba(255, 255, 255, 0.9),
                              inset 0 -1px 0 rgba(0, 0, 0, 0.05)
                            `
                          : `
                              0 2px 4px rgba(0, 0, 0, 0.02),
                              inset 0 1px 0 rgba(255, 255, 255, 0.5)
                            `,
                        border: isActive
                          ? `1.5px solid rgba(255, 255, 255, 0.8)`
                          : '1px solid rgba(255, 255, 255, 0.3)',
                        transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                      }}
                    >
                      {/* Active Glow Ring */}
                      {isActive && (
                        <div
                          className="absolute inset-0 rounded-2xl"
                          style={{
                            background: `linear-gradient(135deg, ${tab.color}15, ${tab.color}05)`,
                            border: `1px solid ${tab.color}30`,
                          }}
                        />
                      )}

                      {/* Icon */}
                      <tab.icon 
                        className="w-5 h-5 transition-all duration-300 relative z-10" 
                        style={{ 
                          color: isActive ? tab.color : '#94a3b8',
                          strokeWidth: isActive ? 2.5 : 1.8,
                          filter: isActive ? `drop-shadow(0 2px 4px ${tab.glowColor})` : 'none',
                        }} 
                      />
                    </div>
                    
                    {/* Label */}
                    <span
                      className="relative z-10"
                      style={{
                        fontSize: '0.6rem',
                        fontWeight: isActive ? '600' : '500',
                        color: isActive ? tab.color : '#94a3b8',
                        letterSpacing: '-0.01em',
                        textShadow: isActive ? `0 1px 2px ${tab.glowColor}` : 'none',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {tab.label}
                    </span>

                    {/* Active Indicator Dot */}
                    {isActive && (
                      <div
                        className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{
                          background: tab.color,
                          boxShadow: `0 0 8px ${tab.glowColor}`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Glow Effect */}
        <div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-8 -z-10"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.08), transparent 70%)',
            filter: 'blur(12px)',
          }}
        />
      </div>
    </div>
  );
}
