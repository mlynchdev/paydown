export interface DebtInput {
  principal: number;
  annualInterestRate: number;
  minimumPaymentPercent: number;
}

export interface UserAllocation {
  extraDebtPayment: number;
  monthlyInvestment: number;
}

export interface InvestmentInput {
  expectedAnnualReturn: number;
}

export interface ScenarioInput {
  debt: DebtInput;
  allocation: UserAllocation;
  investment: InvestmentInput;
  timeHorizonYears: number;
}

export interface MonthlySnapshot {
  month: number;
  debtBalance: number;
  investmentBalance: number;
  netWorth: number;
}

export interface ScenarioResult {
  timeline: MonthlySnapshot[];
  totalInterestPaid: number;
  monthsToPayOffDebt: number;
  finalNetWorth: number;
  finalDebtBalance: number;
  finalInvestmentBalance: number;
}

export interface ComparisonResult {
  debtFirst: ScenarioResult;
  investFirst: ScenarioResult;
  winner: "debtFirst" | "investFirst" | "tie";
  netWorthDifference: number;
}
