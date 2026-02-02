export function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
      <h4 className="font-semibold mb-2">Important Assumptions & Disclaimers</h4>
      <ul className="list-disc list-inside space-y-1 text-amber-700">
        <li>
          Investment returns use the S&P 500 historical average (~10.26% nominal).
          Actual returns vary significantly year to year.
        </li>
        <li>
          Interest and returns are compounded monthly.
        </li>
        <li>
          This calculator does not account for taxes, inflation, or investment
          fees.
        </li>
        <li>
          Minimum payments assume a floor of $25 or the percentage of balance,
          whichever is greater.
        </li>
        <li>
          Past performance does not guarantee future results.
        </li>
      </ul>
      <p className="mt-3 font-medium">
        This is for educational purposes only and is not financial advice. Consult
        a qualified financial advisor for personalized guidance.
      </p>
    </div>
  );
}
