import { Weight, Flame, Beef, Droplet } from "lucide-react";

interface TodaysInputsProps {
  onClick: () => void;
  data?: {
    weight: string;
    calories: string;
    protein: string;
    water: string;
  };
}

export function TodaysInputs({ onClick, data }: TodaysInputsProps) {
  const inputs = [
    {
      icon: Weight,
      label: "Weight",
      value: data?.weight || "—",
      unit: "kg",
      color: "#06b6d4",
    },
    {
      icon: Flame,
      label: "Calories",
      value: data?.calories || "—",
      unit: "kcal",
      color: "#f59e0b",
    },
    {
      icon: Beef,
      label: "Protein",
      value: data?.protein || "—",
      unit: "g",
      color: "#10b981",
    },
    {
      icon: Droplet,
      label: "Water",
      value: data?.water || "—",
      unit: "ml",
      color: "#3b82f6",
    },
  ];

  // Format today's date
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-baseline justify-between mb-3">
        <h2 style={{
          fontSize: '0.875rem',
          fontWeight: '600',
          color: '#1f2937',
          letterSpacing: '-0.01em',
          margin: 0
        }}>
          Today
        </h2>
        <span style={{
          fontSize: '0.6875rem',
          fontWeight: '500',
          color: '#64748b',
          letterSpacing: '-0.01em'
        }}>
          {formattedDate}
        </span>
      </div>

      {/* Card Container - Now clickable */}
      <button
        onClick={onClick}
        className="p-3 rounded-2xl flex-1 text-left transition-all active:scale-98"
        style={{
          background: "#FFFFFF",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
          border: "1px solid rgba(0, 0, 0, 0.06)",
          width: "100%",
          cursor: "pointer",
        }}
      >
        {/* Metric Input Stack - Column layout */}
        <div className="flex flex-col gap-1.5">
          {inputs.map((input, index) => (
            <div
              key={index}
              className="p-2 rounded-xl flex flex-col"
              style={{
                background: "#f8fafc",
                border: "1px solid rgba(0, 0, 0, 0.04)"
              }}
            >
              {/* Icon & Label */}
              <div className="flex items-center gap-1 mb-1">
                <input.icon
                  className="w-3 h-3 flex-shrink-0"
                  style={{ color: input.color, strokeWidth: 1.5 }}
                />
                <span
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: "500",
                    color: "#64748b",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {input.label}
                </span>
              </div>

              {/* Value Display */}
              <div className="flex items-baseline gap-1">
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    color: input.value === "—" ? "#cbd5e1" : "#1f2937",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {input.value}
                </span>
                {input.value !== "—" && (
                  <span
                    style={{
                      fontSize: "0.625rem",
                      fontWeight: "400",
                      color: "#94a3b8",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {input.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </button>
    </div>
  );
}
