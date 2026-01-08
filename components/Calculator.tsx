import React, { useState } from 'react';
import InputForm from './InputForm';
import ResultsDisplay from './ResultsDisplay';
import { CalculatorState, CalculationResults } from '../types';
import { PRICING } from '../constants';

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    numPhoneLines: '',
    currentPhoneCost: '',
    phoneCostType: 'total',
    isBYOD: false,
    
    numTablets: '',
    currentTabletCost: '',
    tabletCostType: 'total',
    
    deviceCredits: {
      iphone16: '',
      iphone16e: '',
      samsungS24: '',
      other: '',
    },
    showDeviceCredits: false
  });

  const [results, setResults] = useState<CalculationResults | null>(null);

  const handleStateChange = (updates: Partial<CalculatorState>) => {
    setState(prev => ({ ...prev, ...updates }));
    // Reset results when inputs change to encourage re-calculation or real-time updates? 
    // Let's keep results visible but maybe we could update in real-time. 
    // For this requirements, explicit Calculate button is requested.
    setResults(null); 
  };

  const calculateResults = () => {
    const numPhones = typeof state.numPhoneLines === 'number' ? state.numPhoneLines : 0;
    const rawCurrentPhoneCost = typeof state.currentPhoneCost === 'number' ? state.currentPhoneCost : 0;
    
    const numTablets = typeof state.numTablets === 'number' ? state.numTablets : 0;
    const rawCurrentTabletCost = typeof state.currentTabletCost === 'number' ? state.currentTabletCost : 0;

    // 1. Current Costs
    const currentMonthlyPhoneCost = state.phoneCostType === 'per_line' 
      ? rawCurrentPhoneCost * numPhones 
      : rawCurrentPhoneCost;

    const currentMonthlyTabletCost = state.tabletCostType === 'per_line'
      ? rawCurrentTabletCost * numTablets
      : rawCurrentTabletCost;

    const totalCurrentMonthlyCost = currentMonthlyPhoneCost + currentMonthlyTabletCost;

    // 2. Clover Costs
    const cloverPhoneRate = state.isBYOD ? PRICING.PHONE.BYOD_FEE : PRICING.PHONE.MONTHLY_ACCESS_FEE;
    const cloverPhonePlanCost = numPhones * cloverPhoneRate;
    
    const cloverTabletPlanCost = numTablets * PRICING.TABLET.MONTHLY_ACCESS_FEE;
    
    const totalCloverMonthlyCost = cloverPhonePlanCost + cloverTabletPlanCost;

    // 3. Savings
    const monthlyPhoneSavings = currentMonthlyPhoneCost - cloverPhonePlanCost;
    const monthlyTabletSavings = currentMonthlyTabletCost - cloverTabletPlanCost;
    const totalMonthlySavings = monthlyPhoneSavings + monthlyTabletSavings;
    const totalAnnualSavings = totalMonthlySavings * 12;

    // 4. Device Credits
    let monthlyDeviceCredits = 0;
    if (state.showDeviceCredits) {
      monthlyDeviceCredits += (typeof state.deviceCredits.iphone16 === 'number' ? state.deviceCredits.iphone16 : 0) * PRICING.DEVICE_CREDITS.IPHONE_16;
      monthlyDeviceCredits += (typeof state.deviceCredits.iphone16e === 'number' ? state.deviceCredits.iphone16e : 0) * PRICING.DEVICE_CREDITS.IPHONE_16E;
      monthlyDeviceCredits += (typeof state.deviceCredits.samsungS24 === 'number' ? state.deviceCredits.samsungS24 : 0) * PRICING.DEVICE_CREDITS.SAMSUNG_S24;
      monthlyDeviceCredits += (typeof state.deviceCredits.other === 'number' ? state.deviceCredits.other : 0) * PRICING.DEVICE_CREDITS.OTHER_SMARTPHONE;
    }

    const netMonthlyCostAfterCredits = Math.max(0, totalCloverMonthlyCost - monthlyDeviceCredits);

    setResults({
      currentMonthlyPhoneCost,
      currentMonthlyTabletCost,
      totalCurrentMonthlyCost,
      cloverPhonePlanCost,
      cloverTabletPlanCost,
      totalCloverMonthlyCost,
      monthlyPhoneSavings,
      monthlyTabletSavings,
      totalMonthlySavings,
      totalAnnualSavings,
      monthlyDeviceCredits,
      netMonthlyCostAfterCredits
    });
  };

  const isValid = 
    typeof state.numPhoneLines === 'number' && state.numPhoneLines > 0 &&
    typeof state.currentPhoneCost === 'number' &&
    // If tablets exist, cost must be provided
    (state.numTablets && state.numTablets > 0 ? typeof state.currentTabletCost === 'number' : true);

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
        
        {/* Input Section */}
        <div className="w-full lg:w-3/5 border-r border-gray-100">
          <InputForm 
            state={state} 
            onChange={handleStateChange} 
            onCalculate={calculateResults}
            isValid={!!isValid}
          />
        </div>

        {/* Output Section */}
        <div className="w-full lg:w-2/5 bg-brand-black min-h-[400px]">
          {results ? (
            <ResultsDisplay results={results} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-gray-400">
              <div className="w-16 h-16 rounded-full border-4 border-gray-700 border-t-clover-green animate-spin mb-6 hidden"></div>
              {/* Static placeholder state */}
              <svg className="w-16 h-16 text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
              <h3 className="font-header text-xl text-white mb-2">Ready to Calculate</h3>
              <p className="font-body text-sm max-w-xs mx-auto">
                Enter your current details on the left to see your potential savings breakdown here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;