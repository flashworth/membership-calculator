import { useCalculator } from '../context/CalculatorContext';
import { exportState, importState } from '../utils/storage';

export function DataControls() {
  const { state, dispatch } = useCalculator();

  const handleExport = () => {
    exportState(state);
  };

  const handleImport = async () => {
    try {
      const importedState = await importState();
      dispatch({
        type: 'LOAD_STATE',
        payload: importedState,
      });
    } catch (error) {
      alert('Failed to import data. Please check the file format.');
      console.error('Import error:', error);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-md p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-black">Data Management</h3>
          <p className="text-xs text-gray-400 mt-1">
            Export or import your calculator scenarios
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-white text-gray-500 border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 font-medium text-sm transition-colors"
          >
            Export JSON
          </button>
          <button
            onClick={handleImport}
            className="px-4 py-2 bg-white text-gray-500 border border-gray-200 rounded-md hover:border-gray-300 hover:bg-gray-50 font-medium text-sm transition-colors"
          >
            Import JSON
          </button>
        </div>
      </div>
    </div>
  );
}
