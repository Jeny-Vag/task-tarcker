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
      
      {/* Top row - Stats and Next Shot side by side */}
      <div className="px-4 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-4">
          <div className="col-span-3">
            <StatCards />
          </div>
          <div className="col-span-1">
            <NextShotRing />
          </div>
        </div>
      </div>
      
      {/* Middle row - Chart and Results side by side */}
      <div className="px-4 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-4">
          <div className="col-span-1">
            <MedicationChart />
          </div>
          <div className="col-span-1">
            <ResultsGrid />
          </div>
        </div>
      </div>
      
      {/* Bottom row - Today's Inputs full width */}
      <div className="px-4 pb-6">
        <div className="max-w-7xl mx-auto">
          <TodaysInputs />
        </div>
      </div>
      
      {/* Add bottom padding to prevent content from being hidden behind nav bar */}
      <div style={{ height: '100px' }} />
      
      <NavigationBar />
    </div>
  );
}
