import { useCalculator } from '../context/CalculatorContext';
import { formatCurrency, formatNumber } from '../utils/calculations';

export function SummaryMetrics() {
  const { state } = useCalculator();

  if (state.projections.length === 0) {
    return null;
  }

  const currentMonth = state.projections[0];
  const finalMonth = state.projections[state.projections.length - 1];
  
  // Calculate cumulative net profit over the projection period
  const cumulativeNetProfit = state.projections.reduce(
    (sum, projection) => sum + projection.netProfit,
    0
  );

  const metrics = [
    {
      label: 'Current Gross Revenue',
      value: formatCurrency(currentMonth.grossRevenue),
      subtext: `${formatNumber(currentMonth.totalMembers)} members`,
    },
    {
      label: 'Platform Cost',
      value: formatCurrency(currentMonth.circleCost),
      subtext: `${currentMonth.circleTier} tier`,
    },
    {
      label: 'Current Net Profit',
      value: formatCurrency(currentMonth.netProfit),
      subtext: `per month`,
    },
    {
      label: `${state.projectionMonths}-Month Projection`,
      value: formatCurrency(cumulativeNetProfit),
      subtext: `${formatNumber(finalMonth.totalMembers)} members at month ${state.projectionMonths}`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-md p-6"
        >
          <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
            {metric.label}
          </div>
          <div className="text-3xl font-bold text-black mb-2">
            {metric.value}
          </div>
          <div className="text-xs text-gray-400">
            {metric.subtext}
          </div>
        </div>
      ))}
    </div>
  );
}
