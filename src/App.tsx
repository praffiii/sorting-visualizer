import { useEffect, useMemo, useState } from 'react';
import AlgorithmInfo from './components/AlgorithmInfo';
import BenchmarkTable from './components/BenchmarkTable';
import ControlPanel from './components/ControlPanel';
import MetricsPanel from './components/MetricsPanel';
import Visualizer from './components/Visualizer';
import {
  ALGORITHM_COMPLEXITY,
  AlgorithmKey,
  Distribution,
  SortStep,
  SpeedSetting,
  generateArray,
  runAlgorithm,
} from './lib/sorting';

type BenchmarkResult = {
  id: string;
  timestamp: string;
  algorithm: string;
  n: number;
  distribution: Distribution;
  timeMs: number;
  comparisons: number;
  swaps: number;
};

const speedToDelay = (speed: SpeedSetting) => {
  if (speed === 'slow') return 480;
  if (speed === 'medium') return 200;
  return 60;
};

const App = () => {
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>('bubble');
  const [distribution, setDistribution] = useState<Distribution>('random');
  const [n, setN] = useState(40);
  const [baseArray, setBaseArray] = useState<number[]>([]);
  const [array, setArray] = useState<number[]>([]);
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<SpeedSetting>('medium');
  const [statusText, setStatusText] = useState('Ready');
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, timeMs: 0 });
  const [comparing, setComparing] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<Set<number>>(new Set());
  const [pivotIndex, setPivotIndex] = useState<number | null>(null);
  const [targetArray, setTargetArray] = useState<number[]>([]);
  const [benchmarkResults, setBenchmarkResults] = useState<BenchmarkResult[]>([]);

  const delay = useMemo(() => speedToDelay(speed), [speed]);

  useEffect(() => {
    handleGenerateArray();
  }, []);

  useEffect(() => {
    if (!isRunning || isPaused) return;
    if (currentStepIndex >= steps.length) {
      finalizeRun();
      return;
    }

    const timeout = window.setTimeout(() => {
      const step = steps[currentStepIndex];
      applyStep(step);
      setCurrentStepIndex((idx) => idx + 1);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isRunning, isPaused, currentStepIndex, steps, delay]);

  const handleGenerateArray = () => {
    const generated = generateArray(n, distribution);
    setBaseArray(generated);
    setArray(generated);
    setSteps([]);
    setCurrentStepIndex(0);
    setIsRunning(false);
    setIsPaused(false);
    setSortedIndices(new Set());
    setComparing([]);
    setSwapping([]);
    setPivotIndex(null);
    setTargetArray([]);
    setMetrics({ comparisons: 0, swaps: 0, timeMs: 0 });
    setStatusText(`Generated ${distribution} data (n=${generated.length})`);
  };

  const handleSizeChange = (value: number) => {
    const generated = generateArray(value, distribution);
    setN(value);
    setBaseArray(generated);
    setArray(generated);
    setSteps([]);
    setCurrentStepIndex(0);
    setIsRunning(false);
    setIsPaused(false);
    setSortedIndices(new Set());
    setComparing([]);
    setSwapping([]);
    setPivotIndex(null);
    setTargetArray([]);
    setMetrics({ comparisons: 0, swaps: 0, timeMs: 0 });
    setStatusText(`Array size set to ${value}`);
  };

  const handlePlay = () => {
    if (isRunning && isPaused) {
      setIsPaused(false);
      setStatusText('Resumed');
      return;
    }
    if (isRunning && !isPaused) return;
    const sourceArray = baseArray.length ? baseArray : generateArray(n, distribution);
    if (baseArray.length === 0) {
      setBaseArray(sourceArray);
      setArray(sourceArray);
    }
    const { steps: newSteps, metrics: runMetrics, sortedArray } = runAlgorithm(
      algorithm,
      sourceArray,
      true,
    );
    setMetrics(runMetrics);
    setSteps(newSteps);
    setTargetArray(sortedArray);
    setCurrentStepIndex(0);
    setSortedIndices(new Set());
    setComparing([]);
    setSwapping([]);
    setPivotIndex(null);
    setArray([...sourceArray]);
    setIsRunning(true);
    setIsPaused(false);
    setStatusText('Running...');
  };

  const handlePause = () => {
    if (!isRunning) return;
    setIsPaused(true);
    setStatusText('Paused');
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setSteps([]);
    setCurrentStepIndex(0);
    setComparing([]);
    setSwapping([]);
    setSortedIndices(new Set());
    setPivotIndex(null);
    setTargetArray([]);
    setArray([...baseArray]);
    setStatusText('Reset to generated array');
  };

  const applyStep = (step: SortStep) => {
    switch (step.type) {
      case 'compare': {
        setComparing(step.indices);
        setSwapping([]);
        setStatusText(`Comparing indices ${step.indices[0]} & ${step.indices[1]}`);
        break;
      }
      case 'swap': {
        const [i, j] = step.indices;
        setArray((prev) => {
          const next = [...prev];
          [next[i], next[j]] = [next[j], next[i]];
          return next;
        });
        setComparing(step.indices);
        setSwapping(step.indices);
        setStatusText(`Swapping indices ${i} & ${j}`);
        break;
      }
      case 'overwrite': {
        setArray((prev) => {
          const next = [...prev];
          next[step.index] = step.value;
          return next;
        });
        setSwapping([step.index]);
        setComparing([]);
        setStatusText(`Writing value ${step.value} at index ${step.index}`);
        break;
      }
      case 'markSorted': {
        setSortedIndices((prev) => {
          const updated = new Set(prev);
          updated.add(step.index);
          return updated;
        });
        setPivotIndex((prev) => (prev === step.index ? null : prev));
        setComparing([]);
        setSwapping([]);
        setStatusText(`Index ${step.index} sorted`);
        break;
      }
      case 'pivot': {
        setPivotIndex(step.index);
        setStatusText(`Pivot at index ${step.index}`);
        break;
      }
      default:
        break;
    }
  };

  const finalizeRun = () => {
    const finalArray = targetArray.length ? targetArray : array;
    setArray(finalArray);
    setIsRunning(false);
    setIsPaused(false);
    setComparing([]);
    setSwapping([]);
    setPivotIndex(null);
    setSortedIndices(new Set(Array.from({ length: finalArray.length }, (_, idx) => idx)));
    setStatusText(`Completed in ${metrics.timeMs.toFixed(2)} ms`);
  };

  const handleBenchmark = () => {
    const sample = generateArray(n, distribution);
    const { metrics: runMetrics } = runAlgorithm(algorithm, sample, false);
    const timestamp = new Date().toLocaleString();
    const newResult: BenchmarkResult = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      timestamp,
      algorithm: ALGORITHM_COMPLEXITY[algorithm].name,
      n,
      distribution,
      timeMs: runMetrics.timeMs,
      comparisons: runMetrics.comparisons,
      swaps: runMetrics.swaps,
    };
    setBenchmarkResults((prev) => [newResult, ...prev]);
    setStatusText('Benchmark: added 1 run');
  };

  const handleDownloadCsv = () => {
    if (benchmarkResults.length === 0) return;
    const header = 'Timestamp,Algorithm,n,Distribution,Time(ms),Comparisons,Swaps';
    const rows = benchmarkResults.map((r) =>
      [
        `"${r.timestamp}"`,
        r.algorithm,
        r.n,
        r.distribution,
        r.timeMs.toFixed(2),
        r.comparisons,
        r.swaps,
      ].join(','),
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'benchmark-results.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearBenchmarks = () => {
    setBenchmarkResults([]);
  };

  const algorithmLabel = ALGORITHM_COMPLEXITY[algorithm].name;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <header className="rounded-2xl border border-stone-200 bg-gradient-to-r from-[#fdfbf5] via-[#f7f2e7] to-[#f1e8d9] p-6 shadow-lg">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-semibold">
          Sorting Laboratory
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900">Sorting Algorithm Visualizer</h1>
        <p className="mt-2 text-stone-600 max-w-3xl">
          Web-based educational tool for learning time complexity. Tune the input, watch the
          algorithm step through comparisons and swaps, and record benchmark runs without animation.
        </p>
      </header>

      <main className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ControlPanel
            algorithm={algorithm}
            distribution={distribution}
            n={n}
            speed={speed}
            isRunning={isRunning}
            isPaused={isPaused}
            onAlgorithmChange={setAlgorithm}
            onDistributionChange={setDistribution}
            onNChange={handleSizeChange}
            onSpeedChange={setSpeed}
            onGenerate={handleGenerateArray}
            onPlay={handlePlay}
            onPause={handlePause}
            onReset={handleReset}
            onBenchmark={handleBenchmark}
          />
        </div>
        <div className="lg:col-span-1">
          <Visualizer
            array={array}
            comparing={comparing}
            swapping={swapping}
            sorted={sortedIndices}
            pivotIndex={pivotIndex}
            statusText={statusText}
          />
        </div>
        <div className="lg:col-span-1 space-y-4">
          <AlgorithmInfo algorithm={algorithm} />
          <MetricsPanel
            metrics={metrics}
            n={n}
            distribution={distribution}
            algorithmLabel={algorithmLabel}
          />
        </div>
      </main>

      <BenchmarkTable
        results={benchmarkResults}
        onClear={handleClearBenchmarks}
        onDownload={handleDownloadCsv}
      />
    </div>
  );
};

export default App;
