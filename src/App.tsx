import { InputForm } from "./components/InputForm";
import { ComparisonChart } from "./components/ComparisonChart";
import { DebtChart } from "./components/DebtChart";
import { ScenarioSummary } from "./components/ScenarioSummary";
import { Disclaimer } from "./components/Disclaimer";
import { useComparisonCalculator } from "./hooks/useComparisonCalculator";

function App() {
  const { result, isCalculating, calculate } = useComparisonCalculator();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Paydown Calculator
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Compare the long-term financial impact of paying off credit card debt
            aggressively versus making minimum payments while investing the
            difference.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Your Scenario
              </h2>
              <InputForm onCalculate={calculate} />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {isCalculating && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                <div className="animate-pulse text-gray-500">Calculating...</div>
              </div>
            )}

            {!isCalculating && result && (
              <>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Net Worth Over Time
                  </h2>
                  <ComparisonChart result={result} />
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Debt Balance Over Time
                  </h2>
                  <DebtChart result={result} />
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Results Summary
                  </h2>
                  <ScenarioSummary result={result} />
                </div>
              </>
            )}

            {!isCalculating && !result && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
                Enter your details and click "Compare Strategies" to see the
                results.
              </div>
            )}

            <Disclaimer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
