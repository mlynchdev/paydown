import { useState, useCallback } from "react";
import type { ScenarioInput } from "../types";
import {
  SP500_AVERAGE_RETURN,
  AVERAGE_CREDIT_CARD_APR,
  DEFAULT_MINIMUM_PAYMENT_PERCENT,
} from "../constants";
import {
  validatePrincipal,
  validateInterestRate,
  validateExtraDebtPayment,
  validateMonthlyInvestment,
  validateMinimumPaymentPercent,
  validateTimeHorizon,
  validateExpectedReturn,
} from "../utils/validators";

interface InputFormProps {
  onCalculate: (input: ScenarioInput) => void;
}

interface FormErrors {
  principal?: string;
  interestRate?: string;
  extraDebtPayment?: string;
  monthlyInvestment?: string;
  minimumPayment?: string;
  timeHorizon?: string;
  expectedReturn?: string;
}

export function InputForm({ onCalculate }: InputFormProps) {
  const [principal, setPrincipal] = useState("10000");
  const [interestRate, setInterestRate] = useState(
    (AVERAGE_CREDIT_CARD_APR * 100).toFixed(2)
  );
  const [extraDebtPayment, setExtraDebtPayment] = useState("300");
  const [monthlyInvestment, setMonthlyInvestment] = useState("200");
  const [minimumPayment, setMinimumPayment] = useState(
    (DEFAULT_MINIMUM_PAYMENT_PERCENT * 100).toFixed(1)
  );
  const [timeHorizon, setTimeHorizon] = useState("10");
  const [expectedReturn, setExpectedReturn] = useState(
    (SP500_AVERAGE_RETURN * 100).toFixed(2)
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const validateAll = useCallback((): boolean => {
    const principalNum = parseFloat(principal);
    const interestRateNum = parseFloat(interestRate) / 100;
    const extraDebtPaymentNum = parseFloat(extraDebtPayment);
    const monthlyInvestmentNum = parseFloat(monthlyInvestment);
    const minimumPaymentNum = parseFloat(minimumPayment) / 100;
    const timeHorizonNum = parseInt(timeHorizon, 10);
    const expectedReturnNum = parseFloat(expectedReturn) / 100;

    const newErrors: FormErrors = {};

    const principalResult = validatePrincipal(principalNum);
    if (!principalResult.isValid) newErrors.principal = principalResult.error;

    const interestRateResult = validateInterestRate(interestRateNum);
    if (!interestRateResult.isValid)
      newErrors.interestRate = interestRateResult.error;

    const extraDebtPaymentResult = validateExtraDebtPayment(extraDebtPaymentNum);
    if (!extraDebtPaymentResult.isValid)
      newErrors.extraDebtPayment = extraDebtPaymentResult.error;

    const monthlyInvestmentResult = validateMonthlyInvestment(monthlyInvestmentNum);
    if (!monthlyInvestmentResult.isValid)
      newErrors.monthlyInvestment = monthlyInvestmentResult.error;

    const minimumPaymentResult = validateMinimumPaymentPercent(minimumPaymentNum);
    if (!minimumPaymentResult.isValid)
      newErrors.minimumPayment = minimumPaymentResult.error;

    const timeHorizonResult = validateTimeHorizon(timeHorizonNum);
    if (!timeHorizonResult.isValid)
      newErrors.timeHorizon = timeHorizonResult.error;

    const expectedReturnResult = validateExpectedReturn(expectedReturnNum);
    if (!expectedReturnResult.isValid)
      newErrors.expectedReturn = expectedReturnResult.error;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [
    principal,
    interestRate,
    extraDebtPayment,
    monthlyInvestment,
    minimumPayment,
    timeHorizon,
    expectedReturn,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) return;

    onCalculate({
      debt: {
        principal: parseFloat(principal),
        annualInterestRate: parseFloat(interestRate) / 100,
        minimumPaymentPercent: parseFloat(minimumPayment) / 100,
      },
      allocation: {
        extraDebtPayment: parseFloat(extraDebtPayment),
        monthlyInvestment: parseFloat(monthlyInvestment),
      },
      investment: {
        expectedAnnualReturn: parseFloat(expectedReturn) / 100,
      },
      timeHorizonYears: parseInt(timeHorizon, 10),
    });
  };

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const errorClass = "text-red-600 text-sm mt-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="principal" className={labelClass}>
          Credit Card Debt
        </label>
        <div className="relative">
          <span className="absolute left-3 top-2 text-gray-500">$</span>
          <input
            id="principal"
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className={`${inputClass} pl-7`}
            placeholder="10000"
            min="0"
            step="100"
          />
        </div>
        {errors.principal && <p className={errorClass}>{errors.principal}</p>}
      </div>

      <div>
        <label htmlFor="interestRate" className={labelClass}>
          Annual Interest Rate (APR)
        </label>
        <div className="relative">
          <input
            id="interestRate"
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            className={`${inputClass} pr-7`}
            placeholder="20.77"
            min="0"
            max="100"
            step="0.01"
          />
          <span className="absolute right-3 top-2 text-gray-500">%</span>
        </div>
        {errors.interestRate && (
          <p className={errorClass}>{errors.interestRate}</p>
        )}
      </div>

      <div>
        <label htmlFor="minimumPayment" className={labelClass}>
          Minimum Payment (% of balance)
        </label>
        <div className="relative">
          <input
            id="minimumPayment"
            type="number"
            value={minimumPayment}
            onChange={(e) => setMinimumPayment(e.target.value)}
            className={`${inputClass} pr-7`}
            placeholder="2.0"
            min="0"
            max="10"
            step="0.1"
          />
          <span className="absolute right-3 top-2 text-gray-500">%</span>
        </div>
        {errors.minimumPayment && (
          <p className={errorClass}>{errors.minimumPayment}</p>
        )}
      </div>

      <hr className="my-4 border-gray-200" />

      <p className="text-sm text-gray-600 font-medium">Monthly Allocation</p>

      <div>
        <label htmlFor="extraDebtPayment" className={labelClass}>
          Extra Debt Payment
        </label>
        <div className="relative">
          <span className="absolute left-3 top-2 text-gray-500">$</span>
          <input
            id="extraDebtPayment"
            type="number"
            value={extraDebtPayment}
            onChange={(e) => setExtraDebtPayment(e.target.value)}
            className={`${inputClass} pl-7`}
            placeholder="300"
            min="0"
            step="10"
          />
        </div>
        <p className="text-gray-500 text-xs mt-1">
          Amount above minimum payment to put toward debt
        </p>
        {errors.extraDebtPayment && (
          <p className={errorClass}>{errors.extraDebtPayment}</p>
        )}
      </div>

      <div>
        <label htmlFor="monthlyInvestment" className={labelClass}>
          Monthly Investment
        </label>
        <div className="relative">
          <span className="absolute left-3 top-2 text-gray-500">$</span>
          <input
            id="monthlyInvestment"
            type="number"
            value={monthlyInvestment}
            onChange={(e) => setMonthlyInvestment(e.target.value)}
            className={`${inputClass} pl-7`}
            placeholder="200"
            min="0"
            step="10"
          />
        </div>
        <p className="text-gray-500 text-xs mt-1">
          Amount to invest each month
        </p>
        {errors.monthlyInvestment && (
          <p className={errorClass}>{errors.monthlyInvestment}</p>
        )}
      </div>

      <hr className="my-4 border-gray-200" />

      <div>
        <label htmlFor="timeHorizon" className={labelClass}>
          Time Horizon
        </label>
        <div className="relative">
          <input
            id="timeHorizon"
            type="number"
            value={timeHorizon}
            onChange={(e) => setTimeHorizon(e.target.value)}
            className={`${inputClass} pr-14`}
            placeholder="10"
            min="1"
            max="40"
            step="1"
          />
          <span className="absolute right-3 top-2 text-gray-500">years</span>
        </div>
        {errors.timeHorizon && (
          <p className={errorClass}>{errors.timeHorizon}</p>
        )}
      </div>

      <div>
        <label htmlFor="expectedReturn" className={labelClass}>
          Expected Investment Return
        </label>
        <div className="relative">
          <input
            id="expectedReturn"
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className={`${inputClass} pr-7`}
            placeholder="10.26"
            min="0"
            max="50"
            step="0.01"
          />
          <span className="absolute right-3 top-2 text-gray-500">%</span>
        </div>
        <p className="text-gray-500 text-xs mt-1">
          S&P 500 historical average: ~10.26% nominal
        </p>
        {errors.expectedReturn && (
          <p className={errorClass}>{errors.expectedReturn}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium transition-colors"
      >
        Compare Strategies
      </button>
    </form>
  );
}
