import React from 'react';
import { CalculatorState, CostType } from '../types';
import { PRICING } from '../constants';

interface InputFormProps {
  state: CalculatorState;
  onChange: (updates: Partial<CalculatorState>) => void;
  onCalculate: () => void;
  isValid: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ state, onChange, onCalculate, isValid }) => {
  
  const handleNumberChange = (field: keyof CalculatorState, value: string) => {
    const num = value === '' ? '' : parseFloat(value);
    // Prevent negative numbers
    if (typeof num === 'number' && num < 0) return;
    onChange({ [field]: num });
  };

  const handleDeviceCreditChange = (field: keyof CalculatorState['deviceCredits'], value: string) => {
    const num = value === '' ? '' : parseInt(value);
    if (typeof num === 'number' && num < 0) return;
    
    onChange({
      deviceCredits: {
        ...state.deviceCredits,
        [field]: num
      }
    });
  };

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="space-y-6">
        <h3 className="font-header text-xl md:text-2xl font-semibold text-clover-green border-b border-gray-100 pb-2">
          Smartphone Details
        </h3>

        {/* Number of Phone Lines */}
        <div className="space-y-2">
          <label className="block text-brand-black font-medium text-lg">
            How many phone lines do you have?
          </label>
          <input
            type="number"
            min="1"
            placeholder="e.g., 15"
            value={state.numPhoneLines}
            onChange={(e) => handleNumberChange('numPhoneLines', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-clover-green focus:border-clover-green outline-none transition-all font-body text-lg"
          />
        </div>

        {/* Current Phone Cost */}
        <div className="space-y-2">
          <label className="block text-brand-black font-medium text-lg">
            What's your current monthly phone bill?
          </label>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="relative w-full">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-body">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={state.currentPhoneCost}
                onChange={(e) => handleNumberChange('currentPhoneCost', e.target.value)}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-clover-green focus:border-clover-green outline-none transition-all font-body text-lg"
              />
            </div>
            
            {/* Toggle Cost Type */}
            <div className="flex bg-gray-100 p-1 rounded-lg shrink-0">
              <button
                type="button"
                onClick={() => onChange({ phoneCostType: 'total' })}
                className={`px-4 py-2 rounded-md text-sm font-header font-semibold transition-all ${
                  state.phoneCostType === 'total' 
                    ? 'bg-white text-clover-green shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Total Bill
              </button>
              <button
                type="button"
                onClick={() => onChange({ phoneCostType: 'per_line' })}
                className={`px-4 py-2 rounded-md text-sm font-header font-semibold transition-all ${
                  state.phoneCostType === 'per_line' 
                    ? 'bg-white text-clover-green shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Per Line
              </button>
            </div>
          </div>
          <p className="text-sm text-brand-gray italic">
            Enter the {state.phoneCostType === 'total' ? 'total monthly amount' : 'cost per line'} you pay for smartphone lines only.
          </p>
        </div>

        {/* BYOD Toggle */}
        <div className="space-y-3">
          <label className="block text-brand-black font-medium text-lg">
            Do your employees use their own devices (BYOD)?
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${state.isBYOD ? 'border-clover-green' : 'border-gray-400'}`}>
                {state.isBYOD && <div className="w-2.5 h-2.5 rounded-full bg-clover-green" />}
              </div>
              <input 
                type="radio" 
                name="byod" 
                checked={state.isBYOD} 
                onChange={() => onChange({ isBYOD: true })}
                className="hidden" 
              />
              <span className={`font-body ${state.isBYOD ? 'text-clover-green font-semibold' : 'text-brand-black'}`}>Yes - BYOD</span>
            </label>
            
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${!state.isBYOD ? 'border-clover-green' : 'border-gray-400'}`}>
                {!state.isBYOD && <div className="w-2.5 h-2.5 rounded-full bg-clover-green" />}
              </div>
              <input 
                type="radio" 
                name="byod" 
                checked={!state.isBYOD} 
                onChange={() => onChange({ isBYOD: false })}
                className="hidden" 
              />
              <span className={`font-body ${!state.isBYOD ? 'text-clover-green font-semibold' : 'text-brand-black'}`}>No - Company devices</span>
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-header text-xl md:text-2xl font-semibold text-clover-green border-b border-gray-100 pb-2">
          Tablet Details
        </h3>

        {/* Number of Tablets */}
        <div className="space-y-2">
          <label className="block text-brand-black font-medium text-lg">
            How many tablets or iPads do you have on a cellular plan?
          </label>
          <input
            type="number"
            min="0"
            placeholder="e.g., 5"
            value={state.numTablets}
            onChange={(e) => handleNumberChange('numTablets', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-clover-green focus:border-clover-green outline-none transition-all font-body text-lg"
          />
        </div>

        {/* Current Tablet Cost - Conditional */}
        {(typeof state.numTablets === 'number' && state.numTablets > 0) && (
          <div className="space-y-2 animate-fadeIn">
            <label className="block text-brand-black font-medium text-lg">
              What's your current monthly tablet bill?
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="relative w-full">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-body">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={state.currentTabletCost}
                  onChange={(e) => handleNumberChange('currentTabletCost', e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-clover-green focus:border-clover-green outline-none transition-all font-body text-lg"
                />
              </div>
              
              {/* Toggle Cost Type for Tablets */}
              <div className="flex bg-gray-100 p-1 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => onChange({ tabletCostType: 'total' })}
                  className={`px-4 py-2 rounded-md text-sm font-header font-semibold transition-all ${
                    state.tabletCostType === 'total' 
                      ? 'bg-white text-clover-green shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Total Bill
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ tabletCostType: 'per_line' })}
                  className={`px-4 py-2 rounded-md text-sm font-header font-semibold transition-all ${
                    state.tabletCostType === 'per_line' 
                      ? 'bg-white text-clover-green shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Per Line
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
            <input
                type="checkbox"
                id="showDeviceCredits"
                checked={state.showDeviceCredits}
                onChange={(e) => onChange({ showDeviceCredits: e.target.checked })}
                className="w-5 h-5 text-clover-green rounded focus:ring-clover-green border-gray-300"
            />
             <label htmlFor="showDeviceCredits" className="font-header text-xl md:text-2xl font-semibold text-clover-green cursor-pointer">
                Interested in device credits?
            </label>
        </div>

        {state.showDeviceCredits && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 space-y-4 animate-fadeIn">
            <p className="font-body text-brand-black mb-4">Enter quantity of new devices needed:</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                 <label className="text-sm font-medium text-brand-black block">iPhone 16 128GB <span className="text-clover-green">(${PRICING.DEVICE_CREDITS.IPHONE_16}/mo credit)</span></label>
                 <input
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={state.deviceCredits.iphone16}
                    onChange={(e) => handleDeviceCreditChange('iphone16', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-clover-green outline-none"
                 />
              </div>
              <div className="space-y-1">
                 <label className="text-sm font-medium text-brand-black block">iPhone 16e 128GB <span className="text-clover-green">(${PRICING.DEVICE_CREDITS.IPHONE_16E}/mo credit)</span></label>
                 <input
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={state.deviceCredits.iphone16e}
                    onChange={(e) => handleDeviceCreditChange('iphone16e', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-clover-green outline-none"
                 />
              </div>
              <div className="space-y-1">
                 <label className="text-sm font-medium text-brand-black block">Samsung S24 128GB <span className="text-clover-green">(${PRICING.DEVICE_CREDITS.SAMSUNG_S24}/mo credit)</span></label>
                 <input
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={state.deviceCredits.samsungS24}
                    onChange={(e) => handleDeviceCreditChange('samsungS24', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-clover-green outline-none"
                 />
              </div>
              <div className="space-y-1">
                 <label className="text-sm font-medium text-brand-black block">Other ($500+ value) <span className="text-clover-green">(${PRICING.DEVICE_CREDITS.OTHER_SMARTPHONE}/mo credit)</span></label>
                 <input
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={state.deviceCredits.other}
                    onChange={(e) => handleDeviceCreditChange('other', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-clover-green outline-none"
                 />
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onCalculate}
        disabled={!isValid}
        className={`w-full py-4 rounded-lg font-header font-bold text-lg text-white shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] ${
            isValid 
            ? 'bg-clover-green hover:bg-[#006b2d]' 
            : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        CALCULATE SAVINGS
      </button>
    </div>
  );
};

export default InputForm;