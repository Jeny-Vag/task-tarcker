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
      <StatCards />
      
      {/* Two equal columns - Chart and Next Shot + Inputs */}
      <div className="px-4 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-4">
          {/* Left - Chart */}
          <div className="col-span-1">
            <MedicationChart />
          </div>
          
          {/* Right - Next Shot and Today's Inputs stacked */}
          <div className="col-span-1 flex flex-col gap-4">
            <NextShotRing />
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
