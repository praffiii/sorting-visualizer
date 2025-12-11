interface VisualizerProps {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: Set<number>;
  pivotIndex: number | null;
  statusText: string;
}

const Visualizer = ({ array, comparing, swapping, sorted, pivotIndex, statusText }: VisualizerProps) => {
  const maxValue = Math.max(...array, 1);

  return (
    <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-stone-500">Array Length</p>
          <p className="text-xl font-semibold text-stone-900">{array.length}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-stone-500">Status</p>
          <p className="text-base font-semibold text-stone-900">{statusText}</p>
        </div>
      </div>

      <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-stone-200 bg-gradient-to-b from-[#fdfbf5] to-[#f2ebdd]">
        <div className="absolute inset-0 flex items-end gap-[1px] px-2 pb-2">
          {array.map((value, idx) => {
            const height = Math.max(10, Math.round((value / maxValue) * 240));
            const isSorted = sorted.has(idx);
            const isSwap = swapping.includes(idx);
            const isCompare = comparing.includes(idx);
            const isPivot = pivotIndex === idx;

            const color = isSorted
              ? 'bg-emerald-500'
              : isSwap
              ? 'bg-rose-400'
              : isPivot
              ? 'bg-sky-400'
              : isCompare
              ? 'bg-amber-500'
              : 'bg-stone-400';

            return (
              <div
                key={idx}
                className={`flex-1 rounded-t ${color} transition-[height,background-color] duration-150`}
                style={{ height, minWidth: array.length > 120 ? '3px' : '6px' }}
                title={`Index ${idx}: ${value}`}
              />
            );
          })}
        </div>
      </div>

      <div className="text-sm text-stone-600">
        <p className="font-semibold text-stone-900">Legend</p>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
          <Legend color="bg-stone-400" label="Default" />
          <Legend color="bg-amber-500" label="Comparing" />
          <Legend color="bg-rose-400" label="Swapping/Overwrite" />
          <Legend color="bg-sky-400" label="Pivot" />
          <Legend color="bg-emerald-500" label="Sorted" />
        </div>
      </div>
    </div>
  );
};

const Legend = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <span className={`h-3 w-3 rounded-sm ${color}`} />
    <span className="text-stone-600">{label}</span>
  </div>
);

export default Visualizer;
