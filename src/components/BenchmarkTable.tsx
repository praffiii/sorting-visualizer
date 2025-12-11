type BenchmarkResult = {
  id: string;
  timestamp: string;
  algorithm: string;
  n: number;
  distribution: string;
  timeMs: number;
  comparisons: number;
  swaps: number;
};

interface BenchmarkTableProps {
  results: BenchmarkResult[];
  onClear: () => void;
  onDownload: () => void;
}

const BenchmarkTable = ({ results, onClear, onDownload }: BenchmarkTableProps) => {
  return (
    <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-500 uppercase tracking-[0.08em]">
            Benchmark History
          </p>
          <p className="text-xs text-stone-500">No animation — one run per click.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onClear}
            className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-100"
          >
            Clear Results
          </button>
          <button
            onClick={onDownload}
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            Download CSV
          </button>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-stone-100 text-stone-600">
            <tr>
              <th className="px-3 py-2 text-left font-semibold">Timestamp</th>
              <th className="px-3 py-2 text-left font-semibold">Algorithm</th>
              <th className="px-3 py-2 text-left font-semibold">n</th>
              <th className="px-3 py-2 text-left font-semibold">Distribution</th>
              <th className="px-3 py-2 text-left font-semibold">Time (ms)</th>
              <th className="px-3 py-2 text-left font-semibold">Comparisons</th>
              <th className="px-3 py-2 text-left font-semibold">Swaps</th>
            </tr>
          </thead>
          <tbody>
            {results.length === 0 ? (
              <tr>
                <td className="px-3 py-3 text-center text-stone-500" colSpan={7}>
                  No benchmark runs yet. Click “Run Benchmark” to start collecting data.
                </td>
              </tr>
            ) : (
              results.map((result) => (
                <tr
                  key={result.id}
                  className="border-b border-stone-200 bg-white hover:bg-stone-50"
                >
                  <td className="px-3 py-2 text-stone-800">{result.timestamp}</td>
                  <td className="px-3 py-2 text-stone-900 font-semibold">{result.algorithm}</td>
                  <td className="px-3 py-2 text-stone-800">{result.n}</td>
                  <td className="px-3 py-2 text-stone-800 capitalize">{result.distribution}</td>
                  <td className="px-3 py-2 text-emerald-700">{result.timeMs.toFixed(2)}</td>
                  <td className="px-3 py-2 text-stone-800">{result.comparisons.toLocaleString()}</td>
                  <td className="px-3 py-2 text-stone-800">{result.swaps.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BenchmarkTable;
