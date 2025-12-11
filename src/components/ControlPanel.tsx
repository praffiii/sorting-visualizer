import { AlgorithmKey, Distribution, SpeedSetting } from '../lib/sorting';

interface ControlPanelProps {
  algorithm: AlgorithmKey;
  distribution: Distribution;
  n: number;
  speed: SpeedSetting;
  isRunning: boolean;
  isPaused: boolean;
  onAlgorithmChange: (value: AlgorithmKey) => void;
  onDistributionChange: (value: Distribution) => void;
  onNChange: (value: number) => void;
  onSpeedChange: (value: SpeedSetting) => void;
  onGenerate: () => void;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onBenchmark: () => void;
}

const algorithmLabels: Record<AlgorithmKey, string> = {
  bubble: 'Bubble Sort',
  selection: 'Selection Sort',
  insertion: 'Insertion Sort',
  merge: 'Merge Sort',
  quick: 'Quick Sort',
};

const ControlPanel = ({
  algorithm,
  distribution,
  n,
  speed,
  isRunning,
  isPaused,
  onAlgorithmChange,
  onDistributionChange,
  onNChange,
  onSpeedChange,
  onGenerate,
  onPlay,
  onPause,
  onReset,
  onBenchmark,
}: ControlPanelProps) => {
  return (
    <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm space-y-4">
      <div>
        <p className="text-sm font-semibold text-stone-500 uppercase tracking-[0.08em]">Algorithm</p>
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as AlgorithmKey)}
          className="mt-2 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-stone-900 outline-none focus:ring-2 focus:ring-amber-500"
        >
          {Object.entries(algorithmLabels).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>Array Size</span>
            <span className="font-semibold text-stone-900">{n}</span>
          </div>
          <input
            type="range"
            min={10}
            max={200}
            value={n}
            onChange={(e) => onNChange(Number(e.target.value))}
            className="mt-2 w-full accent-amber-500"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>Speed</span>
            <span className="font-semibold text-stone-900 capitalize">{speed}</span>
          </div>
          <select
            value={speed}
            onChange={(e) => onSpeedChange(e.target.value as SpeedSetting)}
            className="mt-2 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-stone-900 outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="slow">Slow</option>
            <option value="medium">Medium</option>
            <option value="fast">Fast</option>
          </select>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-stone-500 uppercase tracking-[0.08em]">
          Data Distribution
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
          {(['random', 'sorted', 'reversed'] as Distribution[]).map((type) => (
            <label
              key={type}
              className={`flex cursor-pointer items-center justify-center rounded-lg border px-2 py-2 capitalize transition ${
                distribution === type
                  ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300'
              }`}
            >
              <input
                type="radio"
                name="distribution"
                value={type}
                checked={distribution === type}
                onChange={() => onDistributionChange(type)}
                className="hidden"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onGenerate}
          className="w-full rounded-lg bg-stone-900 px-3 py-2 text-white font-semibold transition hover:bg-stone-800"
        >
          Generate Array
        </button>
        <button
          onClick={onBenchmark}
          className="w-full rounded-lg border border-amber-300 bg-amber-100 px-3 py-2 text-amber-900 font-semibold transition hover:bg-amber-200"
        >
          Run Benchmark (No Animation)
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={onPlay}
          disabled={isRunning && !isPaused}
          className="rounded-lg bg-amber-500 px-3 py-2 font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600"
        >
          Play
        </button>
        <button
          onClick={onPause}
          disabled={!isRunning || isPaused}
          className="rounded-lg bg-stone-200 px-3 py-2 font-semibold text-stone-800 transition hover:bg-stone-300 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
        >
          Pause
        </button>
        <button
          onClick={onReset}
          className="rounded-lg bg-white border border-stone-200 px-3 py-2 font-semibold text-stone-800 transition hover:border-stone-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
