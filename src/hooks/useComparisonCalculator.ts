import { useState, useCallback } from "react";
import type { ScenarioInput, ComparisonResult } from "../types";
import { compareScenarios } from "../utils/calculations";

export function useComparisonCalculator() {
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculate = useCallback((input: ScenarioInput) => {
    setIsCalculating(true);

    // Use setTimeout to allow UI to update before calculation
    setTimeout(() => {
      const comparisonResult = compareScenarios(input);
      setResult(comparisonResult);
      setIsCalculating(false);
    }, 0);
  }, []);

  const reset = useCallback(() => {
    setResult(null);
  }, []);

  return {
    result,
    isCalculating,
    calculate,
    reset,
  };
}
