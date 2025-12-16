import { useState } from "react";
import { Calendar, Clock, ChevronDown } from "lucide-react";
import { DatePickerModal } from "./DatePickerModal";
import { TimePickerModal } from "./TimePickerModal";
import { MedicationDropdown } from "./MedicationDropdown";
import { DosageDropdown } from "./DosageDropdown";
import { InjectionSiteDropdown } from "./InjectionSiteDropdown";
import { ShotData } from "./ShotHistoryCard";

interface AddShotScreenProps {
  onCancel: () => void;
  onSave: (shotData: { 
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
  }) => void;
  currentDaysBetweenShots?: number;
  editingShot?: ShotData;
  initialDate?: Date;
  defaultMedication?: string;
}

export function AddShotScreen({ onCancel, onSave, currentDaysBetweenShots = 7, editingShot, initialDate, defaultMedication = "Ozempic®" }: AddShotScreenProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showMedicationDropdown, setShowMedicationDropdown] = useState(false);
  const [showDosageDropdown, setShowDosageDropdown] = useState(false);
  const [showInjectionSiteDropdown, setShowInjectionSiteDropdown] = useState(false);
  
  const [selectedDate, setSelectedDate] = useState(editingShot?.date || initialDate || new Date());
  const [selectedTime, setSelectedTime] = useState(editingShot?.time || "16:11");
  const [selectedMedication, setSelectedMedication] = useState(editingShot?.medication || defaultMedication);
  const [selectedDosage, setSelectedDosage] = useState(editingShot?.dosage || "2.0 mg");
  const [selectedInjectionSite, setSelectedInjectionSite] = useState(editingShot?.injectionSite || "Stomach - Upper Right");
  const [painLevel, setPainLevel] = useState(editingShot?.painLevel || 0);
  const [notes, setNotes] = useState(editingShot?.notes || "");
  const [daysBetweenShots, setDaysBetweenShots] = useState(editingShot?.daysBetweenShots || currentDaysBetweenShots);
  const [selectedSideEffects, setSelectedSideEffects] = useState<string[]>(editingShot?.sideEffects || []);
  const [sideEffectNote, setSideEffectNote] = useState(editingShot?.sideEffectNote || "");

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const toggleSideEffect = (effect: string) => {
    setSelectedSideEffects(prev => 
      prev.includes(effect) 
        ? prev.filter(e => e !== effect)
        : [...prev, effect]
    );
  };

  const sideEffectsData = {
    "Digestive symptoms": [
      "Nausea", "Vomiting", "Diarrhea", "Constipation", 
      "Stomach pain", "Bloating/gas", "Heartburn", "Burping", 
      "Loss of appetite", "Feeling full quickly"
    ],
    "Energy & general": [
      "Fatigue", "Dizziness", "Headache", "Lightheadedness"
    ],
    "Injection site": [
      "Redness", "Itching", "Small lump", "Bruising"
    ]
  };

  return (
    <div className="pb-4">
      {/* Top Navigation Bar */}
      <div className="px-4 py-6 flex items-center justify-between">
        <button 
          onClick={onCancel}
          style={{ color: '#0891b2', fontWeight: '500' }}
          className="transition-opacity hover:opacity-70"
        >
          Cancel
        </button>
        <h1 style={{ color: '#1f2937', fontWeight: '600' }}>{editingShot ? 'Edit Shot' : 'Add Shot'}</h1>
        <button 
          onClick={() => onSave({ 
            date: selectedDate, 
            time: selectedTime,
            medication: selectedMedication,
            dosage: selectedDosage,
            injectionSite: selectedInjectionSite,
            painLevel,
            notes,
            daysBetweenShots,
            sideEffects: selectedSideEffects,
            sideEffectNote
          })}
          style={{ color: '#0891b2', fontWeight: '500' }}
          className="transition-opacity hover:opacity-70"
        >
          Save
        </button>
      </div>

      <div className="px-4 space-y-6">
        {/* TIME TAKEN Section */}
        <div>
          <h2 style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.05em', fontWeight: '600' }}>TIME TAKEN</h2>
          
          {/* Date Field */}
          <div className="mb-3">
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Date</label>
            <button
              onClick={() => setShowDatePicker(true)}
              className="w-full p-4 rounded-2xl text-left flex items-center justify-between transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <span style={{ color: '#1f2937', fontWeight: '500' }}>{formatDate(selectedDate)}</span>
              <Calendar className="w-5 h-5" style={{ color: '#94a3b8', strokeWidth: 1.5 }} />
            </button>
          </div>

          {/* Time Field */}
          <div>
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Time</label>
            <button
              onClick={() => setShowTimePicker(true)}
              className="w-full p-4 rounded-2xl text-left flex items-center justify-between transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <span style={{ color: '#1f2937', fontWeight: '500' }}>{selectedTime}</span>
              <Clock className="w-5 h-5" style={{ color: '#94a3b8', strokeWidth: 1.5 }} />
            </button>
          </div>
        </div>

        {/* MEDICATION DETAILS Section */}
        <div>
          <h2 style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.05em', fontWeight: '600' }}>MEDICATION DETAILS</h2>
          
          {/* Medication Name */}
          <div className="mb-3">
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Medication Name</label>
            <button
              onClick={() => setShowMedicationDropdown(true)}
              className="w-full p-4 rounded-2xl text-left flex items-center justify-between transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <span style={{ color: '#1f2937', fontWeight: '500' }}>{selectedMedication}</span>
              <ChevronDown className="w-5 h-5" style={{ color: '#94a3b8', strokeWidth: 1.5 }} />
            </button>
          </div>

          {/* Dosage Strength */}
          <div className="mb-3">
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Dosage Strength</label>
            <button
              onClick={() => setShowDosageDropdown(true)}
              className="w-full p-4 rounded-2xl text-left flex items-center justify-between transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <span style={{ color: '#1f2937', fontWeight: '500' }}>{selectedDosage}</span>
              <ChevronDown className="w-5 h-5" style={{ color: '#94a3b8', strokeWidth: 1.5 }} />
            </button>
          </div>

          {/* Injection Site */}
          <div className="mb-3">
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Injection Site</label>
            <button
              onClick={() => setShowInjectionSiteDropdown(true)}
              className="w-full p-4 rounded-2xl text-left flex items-center justify-between transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <span style={{ color: '#1f2937', fontWeight: '500' }}>{selectedInjectionSite}</span>
              <ChevronDown className="w-5 h-5" style={{ color: '#94a3b8', strokeWidth: 1.5 }} />
            </button>
          </div>

          {/* Days Between Shots */}
          <div>
            <label style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.375rem', display: 'block', fontWeight: '500' }}>Days Between Shots</label>
            <input
              type="number"
              min="1"
              max="365"
              value={daysBetweenShots}
              onChange={(e) => setDaysBetweenShots(Number(e.target.value))}
              className="w-full p-4 rounded-2xl focus:outline-none transition-all"
              style={{
                background: '#FFFFFF',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                color: '#1f2937',
                fontWeight: '500'
              }}
            />
          </div>
        </div>

        {/* PAIN LEVEL Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.05em', fontWeight: '600' }}>PAIN LEVEL</h2>
            <span style={{ color: '#1f2937', fontWeight: '500' }}>{painLevel}</span>
          </div>
          
          <div 
            className="p-6 rounded-2xl"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            <div className="flex items-center gap-2">
              {/* Slider Track */}
              <div className="flex-1 relative">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={painLevel}
                  onChange={(e) => setPainLevel(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${painLevel * 10}%, #f1f5f9 ${painLevel * 10}%, #f1f5f9 100%)`,
                  }}
                />
                {/* Dots */}
                <div className="absolute top-0 left-0 right-0 flex justify-between pointer-events-none" style={{ marginTop: '-3px' }}>
                  {[...Array(11)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${i <= painLevel ? 'bg-cyan-500' : 'bg-gray-300'}`}
                      style={{
                        boxShadow: i <= painLevel ? '0 1px 2px rgba(6, 182, 212, 0.3)' : 'none',
                        background: i <= painLevel ? '#06b6d4' : '#e5e7eb'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SIDE EFFECTS Section */}
        <div>
          <h2 style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.05em', fontWeight: '600' }}>SIDE EFFECTS</h2>
          
          <div 
            className="p-5 rounded-3xl space-y-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)'
            }}
          >
            {Object.entries(sideEffectsData).map(([category, effects]) => (
              <div key={category}>
                <h3 
                  className="mb-3"
                  style={{ 
                    fontSize: '0.8125rem', 
                    color: '#64748b', 
                    fontWeight: '600',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {effects.map((effect) => (
                    <button
                      key={effect}
                      onClick={() => toggleSideEffect(effect)}
                      className="px-4 py-2 rounded-full transition-all active:scale-95"
                      style={{
                        background: selectedSideEffects.includes(effect)
                          ? 'linear-gradient(145deg, #a8e6cf, #8ed9b3)'
                          : 'linear-gradient(145deg, #ffffff, #f8fafc)',
                        boxShadow: selectedSideEffects.includes(effect)
                          ? 'inset 2px 2px 4px rgba(16, 185, 129, 0.2), inset -2px -2px 4px rgba(168, 230, 207, 0.3)'
                          : '2px 2px 4px rgba(0, 0, 0, 0.06), -1px -1px 3px rgba(255, 255, 255, 0.8)',
                        border: selectedSideEffects.includes(effect)
                          ? '1px solid rgba(16, 185, 129, 0.2)'
                          : '1px solid rgba(0, 0, 0, 0.06)',
                        fontSize: '0.8125rem',
                        fontWeight: selectedSideEffects.includes(effect) ? '600' : '500',
                        color: selectedSideEffects.includes(effect) ? '#ffffff' : '#64748b',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {effect}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Add a note input */}
            <div>
              <h3 
                className="mb-3"
                style={{ 
                  fontSize: '0.8125rem', 
                  color: '#64748b', 
                  fontWeight: '600',
                  letterSpacing: '-0.01em'
                }}
              >
                Add a note
              </h3>
              <textarea
                value={sideEffectNote}
                onChange={(e) => setSideEffectNote(e.target.value)}
                placeholder="Describe any other side effects..."
                className="w-full p-4 rounded-2xl resize-none focus:outline-none"
                rows={3}
                style={{
                  background: 'linear-gradient(145deg, #f8fcfd, #eef6f8)',
                  boxShadow: 'inset 2px 2px 4px rgba(0, 0, 0, 0.06), inset -1px -1px 3px rgba(255, 255, 255, 0.8)',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  color: '#1f2937',
                  fontWeight: '400',
                  fontSize: '0.875rem'
                }}
              />
            </div>
          </div>
        </div>

        {/* SHOT NOTES Section */}
        <div>
          <h2 style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.05em', fontWeight: '600' }}>SHOT NOTES</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes"
            className="w-full p-4 rounded-2xl resize-none focus:outline-none"
            rows={6}
            style={{
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              color: '#1f2937',
              fontWeight: '400'
            }}
          />
        </div>

        {/* Save Button */}
        <div className="mt-6">
          <button
            onClick={() => onSave({ 
              date: selectedDate, 
              time: selectedTime,
              medication: selectedMedication,
              dosage: selectedDosage,
              injectionSite: selectedInjectionSite,
              painLevel,
              notes,
              daysBetweenShots,
              sideEffects: selectedSideEffects,
              sideEffectNote
            })}
            className="w-full py-4 rounded-2xl transition-all active:scale-98"
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              boxShadow: '0 1px 3px rgba(16, 185, 129, 0.2)',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#10b981',
              letterSpacing: '-0.01em'
            }}
          >
            {editingShot ? 'Save Changes' : 'Save Shot'}
          </button>
        </div>
      </div>

      {/* Modals */}
      {showDatePicker && (
        <DatePickerModal
          selectedDate={selectedDate}
          onSelect={(date) => {
            setSelectedDate(date);
            setShowDatePicker(false);
          }}
          onClose={() => setShowDatePicker(false)}
        />
      )}

      {showTimePicker && (
        <TimePickerModal
          selectedTime={selectedTime}
          onSelect={(time) => {
            setSelectedTime(time);
            setShowTimePicker(false);
          }}
          onClose={() => setShowTimePicker(false)}
        />
      )}

      {showMedicationDropdown && (
        <MedicationDropdown
          selectedMedication={selectedMedication}
          onSelect={(medication) => {
            setSelectedMedication(medication);
            setShowMedicationDropdown(false);
          }}
          onClose={() => setShowMedicationDropdown(false)}
        />
      )}

      {showDosageDropdown && (
        <DosageDropdown
          selectedDosage={selectedDosage}
          onSelect={(dosage) => {
            setSelectedDosage(dosage);
            setShowDosageDropdown(false);
          }}
          onClose={() => setShowDosageDropdown(false)}
        />
      )}

      {showInjectionSiteDropdown && (
        <InjectionSiteDropdown
          selectedSite={selectedInjectionSite}
          onSelect={(site) => {
            setSelectedInjectionSite(site);
            setShowInjectionSiteDropdown(false);
          }}
          onClose={() => setShowInjectionSiteDropdown(false)}
        />
      )}
    </div>
  );
}