import { useState } from "react";
import { Layout } from "lucide-react";
import AppV1 from "./AppOriginal";
import AppV2 from "./AppV2";
import AppV3 from "./AppV3";
import AppV4 from "./AppV4";
import AppV5 from "./AppV5";

export default function LayoutSwitcher() {
  const [currentLayout, setCurrentLayout] = useState(1);

  const layouts = [
    { id: 1, name: "Original", description: "Next Shot + Today's Inputs side by side" },
    { id: 2, name: "Chart Focus", description: "Large chart with compact stats" },
    { id: 3, name: "Horizontal", description: "Stats and countdown in top row" },
    { id: 4, name: "Chart First", description: "Full-width chart emphasis" },
    { id: 5, name: "Balanced", description: "Equal split layout" },
  ];

  const renderLayout = () => {
    switch (currentLayout) {
      case 1:
        return <AppV1 />;
      case 2:
        return <AppV2 />;
      case 3:
        return <AppV3 />;
      case 4:
        return <AppV4 />;
      case 5:
        return <AppV5 />;
      default:
        return <AppV1 />;
    }
  };

  return (
    <div>
      {/* Layout Switcher Controls */}
      <div
        className="fixed top-4 right-4 z-50 p-4 rounded-3xl"
        style={{
          background: 'linear-gradient(145deg, #ffffff, #f0fbff)',
          boxShadow: '6px 6px 12px #c8d8dc, -6px -6px 12px #ffffff',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Layout className="w-5 h-5" style={{ color: '#80deea' }} />
          <span style={{
            fontSize: '0.875rem',
            fontWeight: '600',
            color: '#334155',
            letterSpacing: '-0.01em'
          }}>
            Layout Options
          </span>
        </div>
        
        <div className="flex flex-col gap-2">
          {layouts.map((layout) => (
            <button
              key={layout.id}
              onClick={() => setCurrentLayout(layout.id)}
              className="px-4 py-2 rounded-2xl text-left transition-all duration-300"
              style={{
                background: currentLayout === layout.id
                  ? 'linear-gradient(145deg, #e3f9fc, #cef3f7)'
                  : 'transparent',
                boxShadow: currentLayout === layout.id
                  ? 'inset 2px 2px 4px #d0dfe3, inset -2px -2px 4px #ffffff'
                  : 'none',
              }}
            >
              <div style={{
                fontSize: '0.8125rem',
                fontWeight: '600',
                color: currentLayout === layout.id ? '#334155' : '#64748b',
                letterSpacing: '-0.01em',
                marginBottom: '2px'
              }}>
                {layout.name}
              </div>
              <div style={{
                fontSize: '0.6875rem',
                fontWeight: '400',
                color: '#94a3b8',
                letterSpacing: '-0.01em'
              }}>
                {layout.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Render selected layout */}
      {renderLayout()}
    </div>
  );
}