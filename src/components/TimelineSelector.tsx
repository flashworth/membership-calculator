import { useCalculator } from '../context/CalculatorContext';

const TIMELINE_OPTIONS = [3, 6, 12, 24, 36];

export function TimelineSelector() {
  const { state, dispatch } = useCalculator();

  const handleChange = (months: number) => {
    dispatch({
      type: 'SET_PROJECTION_MONTHS',
      payload: months,
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-md p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-black">Projection Timeline</h3>
          <p className="text-xs text-gray-400 mt-1">
            Select how many months to project into the future
          </p>
        </div>
        <div className="flex gap-2">
          {TIMELINE_OPTIONS.map((months) => (
            <button
              key={months}
              onClick={() => handleChange(months)}
              className={`px-4 py-2 rounded-md font-medium text-sm transition-colors ${
                state.projectionMonths === months
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {months}mo
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
