import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { StatCards } from "./components/StatCards";
import { MedicationChart } from "./components/MedicationChart";
import { NextShotRing } from "./components/NextShotRing";
import { TodaysInputs } from "./components/TodaysInputs";
import { TodaysInputsModal } from "./components/TodaysInputsModal";
import { ResultsGrid } from "./components/ResultsGrid";
import { NavigationBar } from "./components/NavigationBar";
import { AddShotScreen } from "./components/AddShotScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { CalendarScreen } from "./components/CalendarScreen";
import { EditHealthDataModal } from "./components/EditHealthDataModal";
import { ShotHistoryCard, ShotData } from "./components/ShotHistoryCard";
import { EstimatedLevelDisclaimerModal } from "./components/EstimatedLevelDisclaimerModal";
import { Plus } from "lucide-react";
import { buildEstimatedLevelSeries } from "./lib/estimatedLevelModel";
import { convertShotsDataToShots } from "./lib/shotUtils";
import { MEDICATION_PARAMS, getMedicationKey } from "./lib/medicationParams";
import { MedicationKey, TimeRange } from "./lib/types";

export default function App() {
  const [activeTab, setActiveTab] = useState("Summary");
  const [showAddShot, setShowAddShot] = useState(false);
  const [editingShot, setEditingShot] = useState<ShotData | null>(null);
  const [addingShotDate, setAddingShotDate] = useState<Date | null>(null);
  const [startDate] = useState<string>(new Date().toISOString().split('T')[0]); // Track when user started the app
  const [showTodaysInputsModal, setShowTodaysInputsModal] = useState(false);
  const [todaysInputsData, setTodaysInputsData] = useState<{
    weight: string;
    calories: string;
    protein: string;
    water: string;
  } | undefined>(undefined);
  const [lastShotDate, setLastShotDate] = useState<Date | null>(null);
  const [daysBetweenShots, setDaysBetweenShots] = useState(7);
  const [lastDose, setLastDose] = useState("");
  const [shotsTaken, setShotsTaken] = useState(0);
  const [shots, setShots] = useState<ShotData[]>([]);
  
  // Health data for calendar
  const [healthData, setHealthData] = useState<Array<{
    date: string;
    weight: string;
    calories: string;
    protein: string;
    water: string;
  }>>([]);
  const [showEditHealthDataModal, setShowEditHealthDataModal] = useState(false);
  const [editingHealthDate, setEditingHealthDate] = useState<string>("");
  const [editingHealthData, setEditingHealthData] = useState<{
    weight?: string;
    calories?: string;
    protein?: string;
    water?: string;
  } | undefined>(undefined);

  // Settings state
  const [sex, setSex] = useState<"Male" | "Female" | "Other">("Male");
  const [height, setHeight] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "in">("cm");
  const [currentWeight, setCurrentWeight] = useState("");
  const [currentWeightUnit, setCurrentWeightUnit] = useState<"kg" | "lbs">("kg");
  const [goalWeight, setGoalWeight] = useState("");
  const [goalWeightUnit, setGoalWeightUnit] = useState<"kg" | "lbs">("kg");
  const [weightUnit, setWeightUnit] = useState<"Kilograms" | "Pounds" | "Stones">("Kilograms");
  const [heightUnitSetting, setHeightUnitSetting] = useState<"Centimeters" | "Inches">("Centimeters");
  const [fluidUnit, setFluidUnit] = useState<"Ounces" | "Milliliters">("Milliliters");
  
  // Medication and estimated level state
  const [medication, setMedication] = useState<MedicationKey>("semaglutide");
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>("1M");
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  
  // Custom date range for chart
  const [customDateRange, setCustomDateRange] = useState<{ start: Date; end: Date } | undefined>(undefined);
  
  // Medication type from settings (for default in Add Shot)
  const [medicationType, setMedicationType] = useState<string>("Ozempic®");

  // Calculate estimated level series
  const estimatedLevelSeries = useMemo(() => {
    try {
      const convertedShots = convertShotsDataToShots(shots);
      const now = new Date();
      return buildEstimatedLevelSeries(
        convertedShots,
        medication,
        selectedTimeRange,
        now,
        MEDICATION_PARAMS,
        customDateRange
      );
    } catch (error) {
      console.error('Error calculating estimated level series:', error);
      return {
        points: [],
        current: 0,
        maxRaw: 0,
      };
    }
  }, [shots, medication, selectedTimeRange, customDateRange]);

  // Update medication when shots change (use first shot's medication if available)
  useMemo(() => {
    if (shots.length > 0) {
      const firstShot = shots[0];
      const medKey = getMedicationKey(firstShot.medication);
      if (medKey) {
        setMedication(medKey);
      }
    }
  }, [shots]);

  const handleSaveShot = (shotData: { 
    date: Date; 
    time: string;
    medication: string;
    dosage: string;
    injectionSite: string;
    painLevel: number;
    notes: string;
    daysBetweenShots: number;
    sideEffects?: string[];
    sideEffectNote?: string;
  }) => {
    if (editingShot) {
      // Update existing shot
      const updatedShot: ShotData = {
        ...editingShot,
        ...shotData
      };
      setShots(prev => prev.map(s => s.id === editingShot.id ? updatedShot : s));
      setEditingShot(null);
    } else {
      // Create new shot
      const newShot: ShotData = {
        id: Date.now().toString(),
        ...shotData
      };
      setShots(prev => [newShot, ...prev]); // Add to beginning for newest first
      setShotsTaken(prev => prev + 1);
    }
    
    setLastShotDate(shotData.date);
    setDaysBetweenShots(shotData.daysBetweenShots);
    setLastDose(shotData.dosage);
    setShowAddShot(false);
  };

  const handleEditShot = (shot: ShotData) => {
    setEditingShot(shot);
    setShowAddShot(true);
  };

  const handleCancelEdit = () => {
    setEditingShot(null);
    setAddingShotDate(null);
    setShowAddShot(false);
  };

  const handleEditHealthData = (date: string, currentData?: { weight?: string; calories?: string; protein?: string; water?: string }) => {
    setEditingHealthDate(date);
    setEditingHealthData(currentData);
    setShowEditHealthDataModal(true);
  };

  const handleSaveHealthData = (data: {
    date: string;
    weight: string;
    calories: string;
    protein: string;
    water: string;
  }) => {
    setHealthData(prev => {
      const existingIndex = prev.findIndex(item => item.date === data.date);
      if (existingIndex >= 0) {
        // Update existing entry
        const updated = [...prev];
        updated[existingIndex] = data;
        return updated;
      } else {
        // Add new entry
        return [...prev, data];
      }
    });

    // Also update todaysInputsData if it's today
    const today = new Date().toISOString().split('T')[0];
    if (data.date === today) {
      setTodaysInputsData({
        weight: data.weight,
        calories: data.calories,
        protein: data.protein,
        water: data.water,
      });
    }
  };

  const handleEditShotFromCalendar = (calendarShot: {
    date: string;
    name: string;
    dose: string;
    time: string;
    site: string;
    notes?: string;
  }) => {
    // Find the full shot data from our shots array
    const fullShot = shots.find(
      shot => {
        // Format shot date in local timezone to match calendar date format
        const year = shot.date.getFullYear();
        const month = String(shot.date.getMonth() + 1).padStart(2, '0');
        const day = String(shot.date.getDate()).padStart(2, '0');
        const shotDateStr = `${year}-${month}-${day}`;
        
        return shotDateStr === calendarShot.date &&
               shot.medication === calendarShot.name &&
               shot.time === calendarShot.time;
      }
    );
    
    if (fullShot) {
      handleEditShot(fullShot);
    }
  };

  const handleAddShotFromCalendar = (dateStr: string) => {
    // Parse the date string (YYYY-MM-DD) and create a Date object
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    setAddingShotDate(date);
    setShowAddShot(true);
  };

  return (
    <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
      {/* Max-width container for consistent mobile layout */}
      <div className="max-w-md mx-auto">
        {!showAddShot && <Header onAddShotClick={() => setShowAddShot(true)} />}
        
        {/* Add Shot Screen */}
        {showAddShot ? (
          <AddShotScreen 
            onCancel={handleCancelEdit}
            onSave={handleSaveShot}
            currentDaysBetweenShots={daysBetweenShots}
            editingShot={editingShot || undefined}
            initialDate={addingShotDate || undefined}
            defaultMedication={medicationType}
          />
        ) : (
          <>
            {/* Summary Screen */}
            {activeTab === "Summary" && (
              <>
                <StatCards 
                  shotsTaken={shotsTaken}
                  lastDose={lastDose}
                  lastDoseDate={lastShotDate}
                  estimatedLevel={estimatedLevelSeries?.current ?? null}
                />
                <MedicationChart 
                  estimatedLevelSeries={estimatedLevelSeries?.points && estimatedLevelSeries.points.length > 0 ? estimatedLevelSeries : null}
                  selectedTimeRange={selectedTimeRange}
                  onTimeRangeChange={(range) => {
                    setSelectedTimeRange(range);
                    // Initialize custom range when switching to Custom
                    if (range === "Custom" && !customDateRange) {
                      const now = new Date();
                      const start = new Date(now);
                      start.setDate(start.getDate() - 15); // Default: 15 days ago
                      setCustomDateRange({ start, end: now });
                    } else if (range !== "Custom") {
                      setCustomDateRange(undefined);
                    }
                  }}
                  customDateRange={customDateRange}
                  onCustomDateRangeChange={setCustomDateRange}
                  onInfoClick={() => setShowDisclaimerModal(true)}
                  shots={shots}
                />
                
                {/* Next Shot and Today's Inputs - Side by side */}
                <div className="px-3 pb-4">
                  <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-3">
                      <NextShotRing 
                        onAddShotClick={() => setShowAddShot(true)}
                        lastShotDate={lastShotDate}
                        daysBetweenShots={daysBetweenShots}
                      />
                    </div>
                    <div className="col-span-2">
                      <TodaysInputs 
                        onClick={() => setShowTodaysInputsModal(true)}
                        data={todaysInputsData}
                      />
                    </div>
                  </div>
                </div>
                
                <ResultsGrid 
                  todaysWeight={todaysInputsData?.weight}
                  currentWeight={currentWeight}
                  currentWeightUnit={currentWeightUnit}
                  goalWeight={goalWeight}
                  goalWeightUnit={goalWeightUnit}
                  height={height}
                  heightUnit={heightUnit}
                  sex={sex}
                  displayWeightUnit={weightUnit}
                />
              </>
            )}

            {/* Shots Screen */}
            {activeTab === "Shots" && (
              <div className="px-3 pb-48 pt-4">
                {shots.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="mb-6" style={{
                      fontSize: '0.9375rem',
                      fontWeight: '500',
                      color: '#64748b',
                      letterSpacing: '-0.01em'
                    }}>Your shot history will appear here</p>
                    <button
                      onClick={() => setShowAddShot(true)}
                      className="px-6 py-3 rounded-2xl transition-all active:scale-95 flex items-center gap-2 mx-auto"
                      style={{
                        background: 'linear-gradient(145deg, #b3e5f0, #9dd9e6)',
                        boxShadow: '4px 4px 8px #c8d8dc, -4px -4px 8px #ffffff',
                        color: '#ffffff',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      <Plus className="w-5 h-5" />
                      Add Shot
                    </button>
                  </div>
                ) : (
                  <div>
                    {shots.map(shot => (
                      <ShotHistoryCard key={shot.id} shot={shot} onEdit={handleEditShot} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Results Screen */}
            {activeTab === "Results" && (
              <ResultsScreen 
                todaysWeight={todaysInputsData?.weight}
                currentWeight={currentWeight}
                currentWeightUnit={currentWeightUnit}
                goalWeight={goalWeight}
                goalWeightUnit={goalWeightUnit}
                height={height}
                heightUnit={heightUnit}
                sex={sex}
                displayWeightUnit={weightUnit}
                healthData={healthData}
                startDate={startDate}
              />
            )}

            {/* Calendar Screen */}
            {activeTab === "Calendar" && (
              <CalendarScreen 
                shots={shots.map(shot => {
                  // Format date in local timezone to avoid UTC conversion issues
                  const year = shot.date.getFullYear();
                  const month = String(shot.date.getMonth() + 1).padStart(2, '0');
                  const day = String(shot.date.getDate()).padStart(2, '0');
                  const localDateStr = `${year}-${month}-${day}`;
                  
                  return {
                    date: localDateStr,
                    name: shot.medication,
                    dose: shot.dosage,
                    time: shot.time,
                    site: shot.injectionSite,
                    notes: shot.notes,
                    sideEffects: shot.sideEffects,
                    sideEffectNote: shot.sideEffectNote,
                  };
                })}
                healthData={healthData}
                weightUnit={weightUnit === "Kilograms" ? "kg" : weightUnit === "Pounds" ? "lbs" : "st"}
                fluidUnit={fluidUnit === "Milliliters" ? "ml" : "oz"}
                onEditHealthData={handleEditHealthData}
                onEditShot={handleEditShotFromCalendar}
                onAddShot={handleAddShotFromCalendar}
              />
            )}
            
            {/* Settings Screen */}
            {activeTab === "Settings" && (
              <SettingsScreen 
                onClose={() => setActiveTab("Summary")}
                sex={sex}
                setSex={setSex}
                height={height}
                setHeight={setHeight}
                heightUnit={heightUnit}
                setHeightUnit={setHeightUnit}
                currentWeight={currentWeight}
                setCurrentWeight={setCurrentWeight}
                currentWeightUnit={currentWeightUnit}
                setCurrentWeightUnit={setCurrentWeightUnit}
                goalWeight={goalWeight}
                setGoalWeight={setGoalWeight}
                goalWeightUnit={goalWeightUnit}
                setGoalWeightUnit={setGoalWeightUnit}
                weightUnit={weightUnit}
                setWeightUnit={setWeightUnit}
                heightUnitSetting={heightUnitSetting}
                setHeightUnitSetting={setHeightUnitSetting}
                fluidUnit={fluidUnit}
                setFluidUnit={setFluidUnit}
                medicationType={medicationType}
                setMedicationType={setMedicationType}
              />
            )}
            
            {/* Add bottom padding to prevent content from being hidden behind nav bar */}
            <div style={{ height: '120px' }} />
          </>
        )}
      </div>
      
      {!showAddShot && <NavigationBar activeTab={activeTab} setActiveTab={setActiveTab} />}
      
      {/* Today's Inputs Modal */}
      {showTodaysInputsModal && (
        <TodaysInputsModal
          onClose={() => setShowTodaysInputsModal(false)}
          onSave={(data) => {
            setTodaysInputsData(data);
            setShowTodaysInputsModal(false);
            // Also save to healthData array
            const today = new Date().toISOString().split('T')[0];
            handleSaveHealthData({
              date: today,
              ...data,
            });
          }}
          initialData={todaysInputsData}
        />
      )}

      {/* Edit Health Data Modal */}
      {showEditHealthDataModal && (
        <EditHealthDataModal
          isOpen={showEditHealthDataModal}
          onClose={() => setShowEditHealthDataModal(false)}
          onSave={handleSaveHealthData}
          date={editingHealthDate}
          initialData={editingHealthData}
          weightUnit={weightUnit === "Kilograms" ? "kg" : weightUnit === "Pounds" ? "lbs" : "st"}
          fluidUnit={fluidUnit === "Milliliters" ? "ml" : "oz"}
        />
      )}

      {/* Estimated Level Disclaimer Modal */}
      <EstimatedLevelDisclaimerModal
        isOpen={showDisclaimerModal}
        onClose={() => setShowDisclaimerModal(false)}
      />
    </div>
  );
}