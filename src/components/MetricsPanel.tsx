interface MetricsPanelProps {
  metrics: { comparisons: number; swaps: number; timeMs: number };
  n: number;
  distribution: string;
  algorithmLabel: string;
}

const MetricsPanel = ({ metrics, n, distribution, algorithmLabel }: MetricsPanelProps) => {
  const formattedDistribution = distribution.charAt(0).toUpperCase() + distribution.slice(1);

  return (
    <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm space-y-3">
      <div>
        <p className="text-sm font-semibold text-stone-500 uppercase tracking-[0.08em]">
          Last Run Metrics
        </p>
        <p className="text-xl font-semibold text-stone-900 mt-1">{algorithmLabel}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <Metric label="Array size" value={n.toString()} />
        <Metric label="Distribution" value={formattedDistribution} />
        <Metric label="Comparisons" value={metrics.comparisons.toLocaleString()} />
        <Metric label="Swaps/Writes" value={metrics.swaps.toLocaleString()} />
        <Metric label="Time (ms)" value={metrics.timeMs.toFixed(2)} />
      </div>
    </div>
  );
};

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
    <p className="text-xs uppercase tracking-wide text-stone-500">{label}</p>
    <p className="text-base font-semibold text-stone-900">{value}</p>
  </div>
);

export default MetricsPanel;
