import React, { useEffect, useState } from 'react';
import { CalculationResults } from '../types';

interface ResultsDisplayProps {
  results: CalculationResults;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`p-6 md:p-8 bg-brand-black text-white h-full flex flex-col justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <h2 className="font-header text-3xl font-bold mb-8 text-center text-secondary-green border-b border-gray-700 pb-4">
        Your Potential Savings
      </h2>

      <div className="space-y-8">
        
        {/* Monthly Savings Highlight */}
        <div className="text-center bg-gray-800/50 p-6 rounded-xl border border-gray-700">
          <p className="text-gray-400 font-header uppercase tracking-wider text-sm mb-2">Total Monthly Savings</p>
          <div className="font-header font-bold text-5xl md:text-6xl text-secondary-green mb-2">
            {formatCurrency(results.totalMonthlySavings)}
          </div>
          <p className="text-brand-gray font-body italic text-sm">
             {results.totalMonthlySavings < 0 
                ? "Your current plan is very competitive!" 
                : "That's extra cash flow every single month."}
          </p>
        </div>

         {/* Annual Savings Highlight */}
        <div className="text-center">
            <p className="text-white font-header text-lg mb-1">Total Annual Savings</p>
            <div className="font-header font-bold text-3xl md:text-4xl text-white">
                {formatCurrency(results.totalAnnualSavings)}
            </div>
        </div>

        {/* Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-4 border-t border-gray-700">
          <div>
            <h4 className="font-header font-semibold text-secondary-green mb-3">Current Costs</h4>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Phone Plan:</span>
              <span className="font-medium">{formatCurrency(results.totalCurrentMonthlyCost - results.currentMonthlyTabletCost)}</span>
            </div>
            {results.currentMonthlyTabletCost > 0 && (
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-300">Tablet Plan:</span>
                <span className="font-medium">{formatCurrency(results.currentMonthlyTabletCost)}</span>
              </div>
            )}
            <div className="flex justify-between text-base border-t border-gray-600 mt-2 pt-2">
              <span className="font-bold text-white">Total:</span>
              <span className="font-bold text-white">{formatCurrency(results.totalCurrentMonthlyCost)}</span>
            </div>
          </div>

          <div>
            <h4 className="font-header font-semibold text-secondary-green mb-3">Clover Plan</h4>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Phone Plan:</span>
              <span className="font-medium">{formatCurrency(results.cloverPhonePlanCost)}</span>
            </div>
            {results.cloverTabletPlanCost > 0 && (
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-300">Tablet Plan:</span>
                <span className="font-medium">{formatCurrency(results.cloverTabletPlanCost)}</span>
              </div>
            )}
            <div className="flex justify-between text-base border-t border-gray-600 mt-2 pt-2">
              <span className="font-bold text-white">Total:</span>
              <span className="font-bold text-white">{formatCurrency(results.totalCloverMonthlyCost)}</span>
            </div>
          </div>
        </div>

        {/* Device Credits Section */}
        {results.monthlyDeviceCredits > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-700 animate-fadeIn">
            <h4 className="font-header font-semibold text-white mb-3 text-center">Device Credits Applied</h4>
            <div className="bg-clover-green/20 p-4 rounded-lg border border-clover-green/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-200 text-sm">Monthly Credit Value:</span>
                <span className="font-bold text-secondary-green text-lg">-{formatCurrency(results.monthlyDeviceCredits)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-white/10 pt-2">
                <span className="text-white font-medium">Net Monthly Cost:</span>
                <span className="font-bold text-white text-xl">{formatCurrency(results.netMonthlyCostAfterCredits)}</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResultsDisplay;