import { useState, useEffect } from "react";
import { X, Scale, Flame, Apple, Wine } from "lucide-react";

interface EditHealthDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    date: string;
    weight: string;
    calories: string;
    protein: string;
    water: string;
  }) => void;
  date: string;
  initialData?: {
    weight?: string;
    calories?: string;
    protein?: string;
    water?: string;
  };
  weightUnit?: string;
  fluidUnit?: string;
}

export function EditHealthDataModal({
  isOpen,
  onClose,
  onSave,
  date,
  initialData,
  weightUnit = "kg",
  fluidUnit = "ml",
}: EditHealthDataModalProps) {
  const [weight, setWeight] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [water, setWater] = useState("");

  useEffect(() => {
    if (isOpen && initialData) {
      setWeight(initialData.weight || "");
      setCalories(initialData.calories || "");
      setProtein(initialData.protein || "");
      setWater(initialData.water || "");
    } else if (isOpen && !initialData) {
      setWeight("");
      setCalories("");
      setProtein("");
      setWater("");
    }
  }, [isOpen, initialData]);

  const handleSave = () => {
    onSave({
      date,
      weight,
      calories,
      protein,
      water,
    });
    onClose();
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{
        background: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl p-6 pb-8"
        style={{
          background: "linear-gradient(145deg, #f0f9fc, #e0f2f7)",
          boxShadow: "0 -8px 32px rgba(0, 0, 0, 0.1)",
          maxHeight: "85vh",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: "700",
              color: "#1e293b",
              letterSpacing: "-0.02em",
            }}
          >
            Edit Health Data
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{
              background: "linear-gradient(145deg, #e0f2f7, #d0e8ed)",
              boxShadow: "4px 4px 8px #c8d8dc, -2px -2px 6px #ffffff",
            }}
          >
            <X className="w-5 h-5" style={{ color: "#64748b" }} />
          </button>
        </div>

        {/* Date Display */}
        <div
          className="mb-5 p-3 rounded-2xl text-center"
          style={{
            background: "linear-gradient(145deg, #ffffff, #f5fafa)",
            boxShadow: "inset 2px 2px 4px #dae8ec, inset -1px -1px 3px #ffffff",
          }}
        >
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
            }}
          >
            {formatDate(date)}
          </p>
        </div>

        {/* Weight Input */}
        <div className="mb-4">
          <label
            className="flex items-center gap-2 mb-2"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
            }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #80deea, #5bc9d9)",
                boxShadow: "2px 2px 4px #a0d0dc, -1px -1px 2px #b8e8f0",
              }}
            >
              <Scale className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />
            </div>
            Weight ({weightUnit})
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={`Enter weight in ${weightUnit}`}
            className="w-full px-4 py-3 rounded-2xl transition-all"
            style={{
              background: "linear-gradient(145deg, #ffffff, #f5fafa)",
              boxShadow: "inset 3px 3px 6px #d0dfe3, inset -2px -2px 4px #ffffff",
              border: "none",
              outline: "none",
              fontSize: "0.9375rem",
              fontWeight: "500",
              color: "#334155",
              letterSpacing: "-0.01em",
            }}
          />
        </div>

        {/* Calories Input */}
        <div className="mb-4">
          <label
            className="flex items-center gap-2 mb-2"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
            }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #ffab91, #ff8a65)",
                boxShadow: "2px 2px 4px #e0a080, -1px -1px 2px #ffc0a8",
              }}
            >
              <Flame className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />
            </div>
            Calories
          </label>
          <input
            type="number"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="Enter calories"
            className="w-full px-4 py-3 rounded-2xl transition-all"
            style={{
              background: "linear-gradient(145deg, #ffffff, #f5fafa)",
              boxShadow: "inset 3px 3px 6px #d0dfe3, inset -2px -2px 4px #ffffff",
              border: "none",
              outline: "none",
              fontSize: "0.9375rem",
              fontWeight: "500",
              color: "#334155",
              letterSpacing: "-0.01em",
            }}
          />
        </div>

        {/* Protein Input */}
        <div className="mb-4">
          <label
            className="flex items-center gap-2 mb-2"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
            }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #ce93d8, #ba68c8)",
                boxShadow: "2px 2px 4px #c080c8, -1px -1px 2px #e0a8e8",
              }}
            >
              <Apple className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />
            </div>
            Protein (g)
          </label>
          <input
            type="number"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            placeholder="Enter protein in grams"
            className="w-full px-4 py-3 rounded-2xl transition-all"
            style={{
              background: "linear-gradient(145deg, #ffffff, #f5fafa)",
              boxShadow: "inset 3px 3px 6px #d0dfe3, inset -2px -2px 4px #ffffff",
              border: "none",
              outline: "none",
              fontSize: "0.9375rem",
              fontWeight: "500",
              color: "#334155",
              letterSpacing: "-0.01em",
            }}
          />
        </div>

        {/* Water Input */}
        <div className="mb-6">
          <label
            className="flex items-center gap-2 mb-2"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              letterSpacing: "-0.01em",
            }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #a5d6f7, #81c9f0)",
                boxShadow: "2px 2px 4px #b0d0e0, -1px -1px 2px #c8e8f8",
              }}
            >
              <Wine className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />
            </div>
            Water ({fluidUnit})
          </label>
          <input
            type="number"
            value={water}
            onChange={(e) => setWater(e.target.value)}
            placeholder={`Enter water in ${fluidUnit}`}
            className="w-full px-4 py-3 rounded-2xl transition-all"
            style={{
              background: "linear-gradient(145deg, #ffffff, #f5fafa)",
              boxShadow: "inset 3px 3px 6px #d0dfe3, inset -2px -2px 4px #ffffff",
              border: "none",
              outline: "none",
              fontSize: "0.9375rem",
              fontWeight: "500",
              color: "#334155",
              letterSpacing: "-0.01em",
            }}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl transition-all active:scale-98"
            style={{
              background: "linear-gradient(145deg, #f0f9fc, #e0f2f7)",
              boxShadow: "4px 4px 8px #c8d8dc, -2px -2px 6px #ffffff",
              fontSize: "0.9375rem",
              fontWeight: "600",
              color: "#64748b",
              letterSpacing: "-0.01em",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 rounded-2xl transition-all active:scale-98"
            style={{
              background: "linear-gradient(145deg, #a8e6cf, #8ed9b3)",
              boxShadow: "4px 4px 8px #b8d8c8, -2px -2px 6px #c8f0dc",
              fontSize: "0.9375rem",
              fontWeight: "600",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
