import { Header } from "./components/Header";
import { StatCards } from "./components/StatCards";
import { MedicationChart } from "./components/MedicationChart";
import { NextShotRing } from "./components/NextShotRing";
import { TodaysInputs } from "./components/TodaysInputs";
import { ResultsGrid } from "./components/ResultsGrid";
import { NavigationBar } from "./components/NavigationBar";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-mint-50" style={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #e0f7fa 50%, #e8f5e9 100%)' }}>
      <Header />
      
      {/* Full width chart at top for emphasis */}
      <MedicationChart />
      
      {/* Three column layout - Stats, Next Shot, Today's Inputs */}
      <div className="px-4 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-6 gap-4">
          <div className="col-span-2">
            <StatCards />
          </div>
          <div className="col-span-2">
            <NextShotRing />
          </div>
          <div className="col-span-2">
            <TodaysInputs />
          </div>
        </div>
      </div>
      
      <ResultsGrid />
      
      {/* Add bottom padding to prevent content from being hidden behind nav bar */}
      <div style={{ height: '100px' }} />
      
      <NavigationBar />
    </div>
  );
}
