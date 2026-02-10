import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useCalculator } from '../context/CalculatorContext';
import { formatCurrency } from '../utils/calculations';

export function ProjectionChart() {
  const { state } = useCalculator();

  if (state.projections.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-md p-8 flex items-center justify-center h-96">
        <p className="text-sm text-gray-400">No projection data available</p>
      </div>
    );
  }

  // Transform data for stacked area chart
  const chartData = state.projections.map((projection) => ({
    month: `Month ${projection.month}`,
    'Platform Cost': projection.circleCost,
    'Net Profit': Math.max(0, projection.netProfit), // Show only positive profit
    'Gross Revenue': projection.grossRevenue,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const monthIndex = state.projections.findIndex(p => `Month ${p.month}` === data.month);
      const projection = state.projections[monthIndex];
      
      // Calculate cumulative net profit up to this month
      const cumulativeNetProfit = state.projections
        .slice(0, monthIndex + 1)
        .reduce((sum, p) => sum + p.netProfit, 0);

      return (
        <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
          <p className="text-xs font-semibold text-black mb-3">{data.month}</p>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Members:</span>
              <span className="font-medium text-black">{projection.totalMembers}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Gross Revenue:</span>
              <span className="font-medium text-black">
                {formatCurrency(projection.grossRevenue)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Platform Cost:</span>
              <span className="font-medium text-amber-600">
                {formatCurrency(projection.circleCost)}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-gray-200">
              <span className="text-gray-500">Net Profit:</span>
              <span className={`font-bold ${projection.netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatCurrency(projection.netProfit)}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-gray-200">
              <span className="text-gray-500">Cumulative Net Profit:</span>
              <span className={`font-bold ${cumulativeNetProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatCurrency(cumulativeNetProfit)}
              </span>
            </div>
            <div className="flex justify-between gap-4 text-xs">
              <span className="text-gray-400">Platform Tier:</span>
              <span className="text-gray-500">{projection.circleTier}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-md p-6">
      <h2 className="text-black mb-6">Income Projection</h2>
      <ResponsiveContainer width="100%" height={420}>
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
            stroke="#e5e7eb"
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
            stroke="#e5e7eb"
            tickLine={false}
            tickFormatter={(value) => `£${value}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ paddingTop: '24px', fontFamily: 'JetBrains Mono', fontSize: '12px' }}
            iconType="square"
          />
          <Area
            type="monotone"
            dataKey="Platform Cost"
            stackId="1"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#colorCost)"
            name="Platform Cost"
          />
          <Area
            type="monotone"
            dataKey="Net Profit"
            stackId="1"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#colorProfit)"
            name="Net Profit"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-6 text-xs text-gray-400">
        <p>
          The stacked area shows your gross revenue split into platform costs (amber) and net profit (green).
          Hover over the chart to see detailed monthly breakdowns.
        </p>
      </div>
    </div>
  );
}
