import type {
  ScenarioInput,
  ScenarioResult,
  ComparisonResult,
  MonthlySnapshot,
} from "../types";
import { MINIMUM_PAYMENT_FLOOR } from "../constants";

function calculateMinimumPayment(
  balance: number,
  minimumPaymentPercent: number
): number {
  if (balance <= 0) return 0;
  const percentBasedPayment = balance * minimumPaymentPercent;
  return Math.max(percentBasedPayment, Math.min(MINIMUM_PAYMENT_FLOOR, balance));
}

export function calculateDebtFirstScenario(
  input: ScenarioInput
): ScenarioResult {
  const { debt, allocation, investment, timeHorizonYears } = input;
  const totalMonths = timeHorizonYears * 12;
  const monthlyInterestRate = debt.annualInterestRate / 12;
  const monthlyInvestmentReturn = investment.expectedAnnualReturn / 12;

  // Total monthly budget = extra debt payment + monthly investment
  // In debt-first scenario, we put everything toward debt
  const totalMonthlyBudget = allocation.extraDebtPayment + allocation.monthlyInvestment;

  const timeline: MonthlySnapshot[] = [];
  let debtBalance = debt.principal;
  let investmentBalance = 0;
  let totalInterestPaid = 0;
  let monthsToPayOffDebt = 0;
  let debtPaidOff = false;

  // Month 0 - starting point
  timeline.push({
    month: 0,
    debtBalance,
    investmentBalance,
    netWorth: -debtBalance,
  });

  for (let month = 1; month <= totalMonths; month++) {
    if (!debtPaidOff && debtBalance > 0) {
      // Calculate interest for this month
      const interestCharge = debtBalance * monthlyInterestRate;
      totalInterestPaid += interestCharge;

      // Calculate minimum payment
      const minimumPayment = calculateMinimumPayment(
        debtBalance,
        debt.minimumPaymentPercent
      );

      // In debt-first scenario: pay minimum + entire budget toward debt
      const totalDebtPayment = minimumPayment + totalMonthlyBudget;
      const payment = Math.min(totalDebtPayment, debtBalance + interestCharge);
      debtBalance = debtBalance + interestCharge - payment;

      // Compound any existing investments (but don't add new contributions)
      investmentBalance = investmentBalance * (1 + monthlyInvestmentReturn);

      if (debtBalance <= 0.01) {
        debtBalance = 0;
        debtPaidOff = true;
        monthsToPayOffDebt = month;
      }
    } else {
      // Debt is paid off, invest the full monthly budget
      investmentBalance =
        investmentBalance * (1 + monthlyInvestmentReturn) + totalMonthlyBudget;
    }

    timeline.push({
      month,
      debtBalance,
      investmentBalance,
      netWorth: investmentBalance - debtBalance,
    });
  }

  // If debt wasn't paid off within the time horizon
  if (!debtPaidOff) {
    monthsToPayOffDebt = totalMonths;
  }

  const finalSnapshot = timeline[timeline.length - 1];

  return {
    timeline,
    totalInterestPaid,
    monthsToPayOffDebt,
    finalNetWorth: finalSnapshot.netWorth,
    finalDebtBalance: finalSnapshot.debtBalance,
    finalInvestmentBalance: finalSnapshot.investmentBalance,
  };
}

export function calculateBalancedScenario(
  input: ScenarioInput
): ScenarioResult {
  const { debt, allocation, investment, timeHorizonYears } = input;
  const totalMonths = timeHorizonYears * 12;
  const monthlyInterestRate = debt.annualInterestRate / 12;
  const monthlyInvestmentReturn = investment.expectedAnnualReturn / 12;

  const totalMonthlyBudget = allocation.extraDebtPayment + allocation.monthlyInvestment;

  const timeline: MonthlySnapshot[] = [];
  let debtBalance = debt.principal;
  let investmentBalance = 0;
  let totalInterestPaid = 0;
  let monthsToPayOffDebt = 0;
  let debtPaidOff = false;

  // Month 0 - starting point
  timeline.push({
    month: 0,
    debtBalance,
    investmentBalance,
    netWorth: -debtBalance,
  });

  for (let month = 1; month <= totalMonths; month++) {
    if (!debtPaidOff && debtBalance > 0) {
      // Calculate interest for this month
      const interestCharge = debtBalance * monthlyInterestRate;
      totalInterestPaid += interestCharge;

      // Calculate minimum payment
      const minimumPayment = calculateMinimumPayment(
        debtBalance,
        debt.minimumPaymentPercent
      );

      // In balanced scenario: pay minimum + extra debt payment
      const totalDebtPayment = minimumPayment + allocation.extraDebtPayment;
      const actualDebtPayment = Math.min(totalDebtPayment, debtBalance + interestCharge);
      debtBalance = debtBalance + interestCharge - actualDebtPayment;

      // Invest the monthly investment amount
      investmentBalance =
        investmentBalance * (1 + monthlyInvestmentReturn) +
        allocation.monthlyInvestment;

      if (debtBalance <= 0.01) {
        debtBalance = 0;
        debtPaidOff = true;
        monthsToPayOffDebt = month;
      }
    } else {
      // Debt is paid off, invest the full monthly budget
      investmentBalance =
        investmentBalance * (1 + monthlyInvestmentReturn) + totalMonthlyBudget;
    }

    timeline.push({
      month,
      debtBalance,
      investmentBalance,
      netWorth: investmentBalance - debtBalance,
    });
  }

  // If debt wasn't paid off within the time horizon
  if (!debtPaidOff) {
    monthsToPayOffDebt = totalMonths;
  }

  const finalSnapshot = timeline[timeline.length - 1];

  return {
    timeline,
    totalInterestPaid,
    monthsToPayOffDebt,
    finalNetWorth: finalSnapshot.netWorth,
    finalDebtBalance: finalSnapshot.debtBalance,
    finalInvestmentBalance: finalSnapshot.investmentBalance,
  };
}

export function compareScenarios(input: ScenarioInput): ComparisonResult {
  const debtFirst = calculateDebtFirstScenario(input);
  const investFirst = calculateBalancedScenario(input);

  const netWorthDifference = debtFirst.finalNetWorth - investFirst.finalNetWorth;

  let winner: ComparisonResult["winner"];
  if (Math.abs(netWorthDifference) < 1) {
    winner = "tie";
  } else if (netWorthDifference > 0) {
    winner = "debtFirst";
  } else {
    winner = "investFirst";
  }

  return {
    debtFirst,
    investFirst,
    winner,
    netWorthDifference: Math.abs(netWorthDifference),
  };
}
