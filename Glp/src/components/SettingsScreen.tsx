import { AccountSummaryCard } from "./AccountSummaryCard";
import { PersonalProfileCard } from "./PersonalProfileCard";
import { HeightCard } from "./HeightCard";
import { CurrentWeightCard } from "./CurrentWeightCard";
import { GoalWeightCard } from "./GoalWeightCard";
import { MedicationTypeCard } from "./MedicationTypeCard";
import { MedicationDropdown } from "./MedicationDropdown";
import { DaysBetweenShotsCard } from "./DaysBetweenShotsCard";
import { WeightUnitCard } from "./WeightUnitCard";
import { HeightUnitCard } from "./HeightUnitCard";
import { FluidUnitCard } from "./FluidUnitCard";
import { SupportItemsCard } from "./SupportItemsCard";
import { PrivacyTermsCard } from "./PrivacyTermsCard";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface SettingsScreenProps {
  onClose: () => void;
  sex: "Male" | "Female" | "Other";
  setSex: (sex: "Male" | "Female" | "Other") => void;
  height: string;
  setHeight: (height: string) => void;
  heightUnit: "cm" | "in";
  setHeightUnit: (unit: "cm" | "in") => void;
  currentWeight: string;
  setCurrentWeight: (weight: string) => void;
  currentWeightUnit: "kg" | "lbs";
  setCurrentWeightUnit: (unit: "kg" | "lbs") => void;
  goalWeight: string;
  setGoalWeight: (weight: string) => void;
  goalWeightUnit: "kg" | "lbs";
  setGoalWeightUnit: (unit: "kg" | "lbs") => void;
  weightUnit: "Kilograms" | "Pounds" | "Stones";
  setWeightUnit: (unit: "Kilograms" | "Pounds" | "Stones") => void;
  heightUnitSetting: "Centimeters" | "Inches";
  setHeightUnitSetting: (unit: "Centimeters" | "Inches") => void;
  fluidUnit: "Ounces" | "Milliliters";
  setFluidUnit: (unit: "Ounces" | "Milliliters") => void;
  medicationType: string;
  setMedicationType: (medication: string) => void;
}

export function SettingsScreen({ 
  onClose,
  sex,
  setSex,
  height,
  setHeight,
  heightUnit,
  setHeightUnit,
  currentWeight,
  setCurrentWeight,
  currentWeightUnit,
  setCurrentWeightUnit,
  goalWeight,
  setGoalWeight,
  goalWeightUnit,
  setGoalWeightUnit,
  weightUnit,
  setWeightUnit,
  heightUnitSetting,
  setHeightUnitSetting,
  fluidUnit,
  setFluidUnit,
  medicationType,
  setMedicationType
}: SettingsScreenProps) {
  // Section expansion states
  const [accountExpanded, setAccountExpanded] = useState(false);
  const [bodyMetricsExpanded, setBodyMetricsExpanded] = useState(false);
  const [shotSettingsExpanded, setShotSettingsExpanded] = useState(false);
  const [measurementUnitsExpanded, setMeasurementUnitsExpanded] = useState(false);
  const [supportLegalExpanded, setSupportLegalExpanded] = useState(false);

  // Account
  const handleEditAccount = () => {
    console.log("Edit account clicked");
  };

  // Personal Profile
  const [birthYear, setBirthYear] = useState("1990");

  // Shot Settings
  const [daysBetweenShots, setDaysBetweenShots] = useState(7);
  const [showMedicationDropdown, setShowMedicationDropdown] = useState(false);
  
  const handleBirthYearClick = () => {
    console.log("Birth year picker clicked");
  };

  const handleMedicationTypeClick = () => {
    setShowMedicationDropdown(true);
  };

  const handleMedicationSelect = (medication: string) => {
    setMedicationType(medication);
    setShowMedicationDropdown(false);
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        background: '#FFFFFF',
      }}
    >
      {/* Content */}
      <div className="px-4 pt-6 pb-48 space-y-3">
        {/* SECTION: Account & Personal Data */}
        <div>
          {/* Section Header Button */}
          <button
            onClick={() => setAccountExpanded(!accountExpanded)}
            className="w-full flex items-center justify-between p-5 rounded-2xl transition-all active:scale-98 mb-3"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
            }}>
              Account & Personal Data
            </h2>
            <ChevronDown 
              className="w-5 h-5 transition-transform duration-300"
              style={{ 
                color: '#64748b',
                strokeWidth: 1.5,
                transform: accountExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }} 
            />
          </button>

          {/* Collapsible Content */}
          <div 
            style={{
              maxHeight: accountExpanded ? '1000px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
            }}
          >
            <AccountSummaryCard 
              userName="Alex Morgan"
              userEmail="alex.morgan@email.com"
              onEdit={handleEditAccount}
            />
          </div>
        </div>

        {/* SECTION: Personalization & Body Metrics */}
        <div>
          {/* Section Header Button */}
          <button
            onClick={() => setBodyMetricsExpanded(!bodyMetricsExpanded)}
            className="w-full flex items-center justify-between p-5 rounded-2xl transition-all active:scale-98 mb-3"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
            }}>
              Personalization & Body Metrics
            </h2>
            <ChevronDown 
              className="w-5 h-5 transition-transform duration-300"
              style={{ 
                color: '#64748b',
                strokeWidth: 1.5,
                transform: bodyMetricsExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }} 
            />
          </button>
          
          {/* Collapsible Content */}
          <div 
            style={{
              maxHeight: bodyMetricsExpanded ? '2000px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
            }}
          >
            <div className="space-y-3">
              <PersonalProfileCard
                sex={sex}
                birthYear={birthYear}
                onSexChange={setSex}
                onBirthYearClick={handleBirthYearClick}
              />

              <HeightCard
                height={height}
                unit={heightUnit}
                onHeightChange={setHeight}
                onUnitChange={setHeightUnit}
              />

              <CurrentWeightCard
                weight={currentWeight}
                unit={currentWeightUnit}
                onWeightChange={setCurrentWeight}
                onUnitChange={setCurrentWeightUnit}
              />

              <GoalWeightCard
                weight={goalWeight}
                unit={goalWeightUnit}
                onWeightChange={setGoalWeight}
                onUnitChange={setGoalWeightUnit}
              />
            </div>
          </div>
        </div>

        {/* SECTION: Shot Settings */}
        <div>
          {/* Section Header Button */}
          <button
            onClick={() => setShotSettingsExpanded(!shotSettingsExpanded)}
            className="w-full flex items-center justify-between p-5 rounded-2xl transition-all active:scale-98 mb-3"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
            }}>
              Shot Settings
            </h2>
            <ChevronDown 
              className="w-5 h-5 transition-transform duration-300"
              style={{ 
                color: '#64748b',
                strokeWidth: 1.5,
                transform: shotSettingsExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }} 
            />
          </button>
          
          {/* Collapsible Content */}
          <div 
            style={{
              maxHeight: shotSettingsExpanded ? '2000px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
            }}
          >
            <div className="space-y-3">
              <MedicationTypeCard
                selectedMedication={medicationType}
                onClick={handleMedicationTypeClick}
              />

              <DaysBetweenShotsCard
                selectedDays={daysBetweenShots}
                onDaysChange={setDaysBetweenShots}
              />
            </div>
          </div>
        </div>

        {/* SECTION: Measurement Units */}
        <div>
          {/* Section Header Button */}
          <button
            onClick={() => setMeasurementUnitsExpanded(!measurementUnitsExpanded)}
            className="w-full flex items-center justify-between p-5 rounded-2xl transition-all active:scale-98 mb-3"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
            }}>
              Measurement Units
            </h2>
            <ChevronDown 
              className="w-5 h-5 transition-transform duration-300"
              style={{ 
                color: '#64748b',
                strokeWidth: 1.5,
                transform: measurementUnitsExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }} 
            />
          </button>
          
          {/* Collapsible Content */}
          <div 
            style={{
              maxHeight: measurementUnitsExpanded ? '2000px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
            }}
          >
            <div className="space-y-3">
              <WeightUnitCard
                selectedUnit={weightUnit}
                onUnitChange={setWeightUnit}
              />

              <HeightUnitCard
                selectedUnit={heightUnitSetting}
                onUnitChange={setHeightUnitSetting}
              />

              <FluidUnitCard
                selectedUnit={fluidUnit}
                onUnitChange={setFluidUnit}
              />
            </div>
          </div>
        </div>

        {/* SECTION: Support & Legal */}
        <div>
          {/* Section Header Button */}
          <button
            onClick={() => setSupportLegalExpanded(!supportLegalExpanded)}
            className="w-full flex items-center justify-between p-5 rounded-2xl transition-all active:scale-98 mb-3"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <h2 style={{
              fontSize: '0.9375rem',
              fontWeight: '600',
              color: '#1f2937',
              letterSpacing: '-0.01em',
            }}>
              Support & Legal
            </h2>
            <ChevronDown 
              className="w-5 h-5 transition-transform duration-300"
              style={{ 
                color: '#64748b',
                strokeWidth: 1.5,
                transform: supportLegalExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }} 
            />
          </button>
          
          {/* Collapsible Content */}
          <div 
            style={{
              maxHeight: supportLegalExpanded ? '2000px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-in-out',
            }}
          >
            <div className="space-y-3">
              <SupportItemsCard />
              <PrivacyTermsCard />
            </div>
          </div>
        </div>
      </div>

      {/* Medication Dropdown */}
      {showMedicationDropdown && (
        <MedicationDropdown
          selectedMedication={medicationType}
          onSelect={handleMedicationSelect}
          onClose={() => setShowMedicationDropdown(false)}
        />
      )}
    </div>
  );
}