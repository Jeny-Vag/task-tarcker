import { X, Info } from "lucide-react";

interface BMIInfoModalProps {
  onClose: () => void;
  currentBMI: number;
  sex: "Male" | "Female" | "Other";
}

export function BMIInfoModal({ onClose, currentBMI, sex }: BMIInfoModalProps) {
  const bmiRanges = [
    {
      category: "Underweight",
      range: "< 18.5",
      color: "#64b5f6",
      bgGradient: "linear-gradient(145deg, #e3f2fd, #d1e9fc)",
      isActive: currentBMI > 0 && currentBMI < 18.5,
    },
    {
      category: "Normal weight",
      range: "18.5 - 24.9",
      color: "#81c784",
      bgGradient: "linear-gradient(145deg, #e8f5e9, #d4ead5)",
      isActive: currentBMI >= 18.5 && currentBMI < 25,
    },
    {
      category: "Overweight",
      range: "25 - 29.9",
      color: "#ffb74d",
      bgGradient: "linear-gradient(145deg, #fff3e0, #ffe4cc)",
      isActive: currentBMI >= 25 && currentBMI < 30,
    },
    {
      category: "Obese",
      range: "≥ 30",
      color: "#ef5350",
      bgGradient: "linear-gradient(145deg, #ffebee, #ffd6d5)",
      isActive: currentBMI >= 30,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6"
        style={{
          background: "linear-gradient(145deg, #ffffff, #f5fafa)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #a5d6f7, #90c9f0)",
                boxShadow: "2px 2px 4px #c8d8dc, -1px -1px 2px #ffffff",
              }}
            >
              <Info className="w-5 h-5" style={{ color: "#ffffff" }} />
            </div>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: "700",
                color: "#1e293b",
                letterSpacing: "-0.01em",
              }}
            >
              BMI Information
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{
              background: "linear-gradient(145deg, #f0f9fc, #e0f2f7)",
              boxShadow: "3px 3px 6px #c8d8dc, -2px -2px 4px #ffffff",
            }}
          >
            <X className="w-5 h-5" style={{ color: "#64748b" }} />
          </button>
        </div>

        {/* Current BMI Display */}
        {currentBMI > 0 && (
          <div
            className="mb-6 p-4 rounded-2xl"
            style={{
              background: "linear-gradient(145deg, #e8f4f8, #deeef5)",
              boxShadow:
                "inset 2px 2px 5px rgba(0,0,0,0.08), inset -2px -2px 5px rgba(255,255,255,0.9)",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: "600",
                color: "#64748b",
                letterSpacing: "-0.01em",
                marginBottom: "0.25rem",
              }}
            >
              Your Current BMI
            </p>
            <p
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                color: "#334155",
                letterSpacing: "-0.02em",
              }}
            >
              {currentBMI.toFixed(1)}
            </p>
          </div>
        )}

        {/* BMI Ranges */}
        <div className="space-y-3">
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
              marginBottom: "0.5rem",
            }}
          >
            BMI Categories
          </p>
          {bmiRanges.map((range, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl transition-all"
              style={{
                background: range.isActive
                  ? range.bgGradient
                  : "linear-gradient(145deg, #f8fbfc, #f0f5f7)",
                boxShadow: range.isActive
                  ? "6px 6px 12px #c8d8dc, -4px -4px 10px #ffffff"
                  : "3px 3px 6px #d8e2e6, -2px -2px 4px #ffffff",
                border: range.isActive ? `2px solid ${range.color}` : "2px solid transparent",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: range.color,
                      boxShadow: `0 0 8px ${range.color}66`,
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: range.isActive ? "700" : "600",
                      color: range.isActive ? "#1e293b" : "#475569",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {range.category}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: "600",
                    color: "#64748b",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {range.range}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Sex-Specific Context */}
        {sex !== "Other" && (
          <div
            className="mt-4 p-4 rounded-2xl"
            style={{
              background: "linear-gradient(145deg, #fff8e1, #fff3cc)",
              boxShadow: "inset 1px 1px 3px rgba(0,0,0,0.06), inset -1px -1px 3px rgba(255,255,255,0.9)",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: "600",
                color: "#f57c00",
                letterSpacing: "-0.01em",
                marginBottom: "0.375rem",
              }}
            >
              💡 {sex === "Male" ? "Male" : "Female"} Context
            </p>
            <p
              style={{
                fontSize: "0.6875rem",
                fontWeight: "500",
                color: "#64748b",
                letterSpacing: "-0.01em",
                lineHeight: "1.4",
              }}
            >
              {sex === "Male" 
                ? "Men typically have more muscle mass than fat. BMI may overestimate body fat in athletic men with high muscle mass."
                : "Women naturally have a higher body fat percentage than men. The same BMI may indicate different body composition compared to men."}
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6">
          <p
            style={{
              fontSize: "0.6875rem",
              fontWeight: "500",
              color: "#94a3b8",
              letterSpacing: "-0.01em",
              lineHeight: "1.4",
            }}
          >
            Note: BMI is a general indicator and may not account for muscle mass, bone density,
            and other factors. Consult with a healthcare professional for personalized advice.
          </p>
        </div>
      </div>
    </div>
  );
}