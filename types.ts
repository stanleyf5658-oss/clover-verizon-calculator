export type CostType = 'total' | 'per_line';

export interface CalculatorState {
  numPhoneLines: number | '';
  currentPhoneCost: number | '';
  phoneCostType: CostType;
  isBYOD: boolean;
  
  numTablets: number | '';
  currentTabletCost: number | '';
  tabletCostType: CostType;
  
  deviceCredits: {
    iphone16: number | '';
    iphone16e: number | '';
    samsungS24: number | '';
    other: number | '';
  };

  showDeviceCredits: boolean;
}

export interface CalculationResults {
  currentMonthlyPhoneCost: number;
  currentMonthlyTabletCost: number;
  totalCurrentMonthlyCost: number;
  
  cloverPhonePlanCost: number;
  cloverTabletPlanCost: number;
  totalCloverMonthlyCost: number;
  
  monthlyPhoneSavings: number;
  monthlyTabletSavings: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  
  monthlyDeviceCredits: number;
  netMonthlyCostAfterCredits: number;
}