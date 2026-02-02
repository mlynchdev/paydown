import {
  MIN_TIME_HORIZON_YEARS,
  MAX_TIME_HORIZON_YEARS,
} from "../constants";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validatePrincipal(value: number): ValidationResult {
  if (isNaN(value) || value <= 0) {
    return { isValid: false, error: "Debt amount must be greater than $0" };
  }
  if (value > 1_000_000) {
    return { isValid: false, error: "Debt amount must be less than $1,000,000" };
  }
  return { isValid: true };
}

export function validateInterestRate(value: number): ValidationResult {
  if (isNaN(value) || value < 0) {
    return { isValid: false, error: "Interest rate must be 0% or greater" };
  }
  if (value > 1) {
    return { isValid: false, error: "Interest rate must be less than 100%" };
  }
  return { isValid: true };
}

export function validateExtraDebtPayment(value: number): ValidationResult {
  if (isNaN(value) || value < 0) {
    return { isValid: false, error: "Extra debt payment must be $0 or greater" };
  }
  return { isValid: true };
}

export function validateMonthlyInvestment(value: number): ValidationResult {
  if (isNaN(value) || value < 0) {
    return { isValid: false, error: "Monthly investment must be $0 or greater" };
  }
  return { isValid: true };
}

export function validateMinimumPaymentPercent(value: number): ValidationResult {
  if (isNaN(value) || value <= 0) {
    return { isValid: false, error: "Minimum payment must be greater than 0%" };
  }
  if (value > 0.1) {
    return { isValid: false, error: "Minimum payment must be 10% or less" };
  }
  return { isValid: true };
}

export function validateTimeHorizon(value: number): ValidationResult {
  if (isNaN(value) || value < MIN_TIME_HORIZON_YEARS) {
    return {
      isValid: false,
      error: `Time horizon must be at least ${MIN_TIME_HORIZON_YEARS} year`,
    };
  }
  if (value > MAX_TIME_HORIZON_YEARS) {
    return {
      isValid: false,
      error: `Time horizon must be ${MAX_TIME_HORIZON_YEARS} years or less`,
    };
  }
  return { isValid: true };
}

export function validateExpectedReturn(value: number): ValidationResult {
  if (isNaN(value) || value < 0) {
    return { isValid: false, error: "Expected return must be 0% or greater" };
  }
  if (value > 0.5) {
    return { isValid: false, error: "Expected return must be 50% or less" };
  }
  return { isValid: true };
}
