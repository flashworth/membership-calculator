import { CalculatorProvider } from './context/CalculatorContext';
import { SummaryMetrics } from './components/SummaryMetrics';
import { ProjectionChart } from './components/ProjectionChart';
import { TimelineSelector } from './components/TimelineSelector';
import { MembershipTierList } from './components/MembershipTierList';
import { CirclePricingConfig } from './components/CirclePricingConfig';
import { DataControls } from './components/DataControls';

function App() {
  return (
    <CalculatorProvider>
      <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-8">
        <div className="max-w-8xl mx-auto space-y-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-black mb-3">
              Online Membership Income Calculator
            </h1>
            <p className="text-sm text-gray-500">
              Model your community business income with membership pricing and platform costs
            </p>
          </div>

          {/* Summary Metrics */}
          <SummaryMetrics />

          {/* Chart */}
          <ProjectionChart />

          {/* Timeline Selector */}
          <TimelineSelector />

          {/* Configuration Section */}
          <div className="space-y-8">
            {/* Membership Tiers */}
            <MembershipTierList />

            {/* Platform Pricing */}
            <CirclePricingConfig />
          </div>

          {/* Data Controls */}
          <DataControls />

          {/* Footer */}
          <div className="text-xs text-gray-400 pt-12 border-t border-gray-200">
            <p>
              All data is saved automatically to your browser's local storage.
              Use Export/Import to backup or share scenarios.
            </p>
          </div>
        </div>
      </div>
    </CalculatorProvider>
  );
}

export default App;
