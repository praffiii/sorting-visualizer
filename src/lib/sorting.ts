export type AlgorithmKey = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';
export type Distribution = 'random' | 'sorted' | 'reversed';
export type SpeedSetting = 'slow' | 'medium' | 'fast';

export interface SortMetrics {
  comparisons: number;
  swaps: number;
  timeMs: number;
}

export type SortStep =
  | { type: 'compare'; indices: [number, number] }
  | { type: 'swap'; indices: [number, number] }
  | { type: 'overwrite'; index: number; value: number }
  | { type: 'markSorted'; index: number }
  | { type: 'pivot'; index: number };

export interface SortRun {
  steps: SortStep[];
  metrics: SortMetrics;
  sortedArray: number[];
}

export const ALGORITHM_COMPLEXITY: Record<
  AlgorithmKey,
  { name: string; best: string; average: string; worst: string; space: string }
> = {
  bubble: {
    name: 'Bubble Sort',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  selection: {
    name: 'Selection Sort',
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  insertion: {
    name: 'Insertion Sort',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  merge: {
    name: 'Merge Sort',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
  },
  quick: {
    name: 'Quick Sort',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
  },
};

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export const generateArray = (n: number, distribution: Distribution): number[] => {
  const base = Array.from({ length: n }, () => Math.floor(Math.random() * 450) + 20);
  if (distribution === 'sorted') {
    return [...base].sort((a, b) => a - b);
  }
  if (distribution === 'reversed') {
    return [...base].sort((a, b) => b - a);
  }
  return base;
};

export const runAlgorithm = (algorithm: AlgorithmKey, input: number[], withSteps = true): SortRun => {
  switch (algorithm) {
    case 'bubble':
      return bubbleSort(input, withSteps);
    case 'selection':
      return selectionSort(input, withSteps);
    case 'insertion':
      return insertionSort(input, withSteps);
    case 'merge':
      return mergeSort(input, withSteps);
    case 'quick':
      return quickSort(input, withSteps);
    default:
      return bubbleSort(input, withSteps);
  }
};

const bubbleSort = (input: number[], withSteps: boolean): SortRun => {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const start = now();

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons++;
      if (withSteps) {
        steps.push({ type: 'compare', indices: [j, j + 1] });
      }
      if (arr[j] > arr[j + 1]) {
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        if (withSteps) {
          steps.push({ type: 'swap', indices: [j, j + 1] });
        }
      }
    }
    if (withSteps) {
      steps.push({ type: 'markSorted', index: arr.length - 1 - i });
    }
  }

  const timeMs = now() - start;
  return { steps: withSteps ? steps : [], metrics: { comparisons, swaps, timeMs }, sortedArray: arr };
};

const selectionSort = (input: number[], withSteps: boolean): SortRun => {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const start = now();

  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      comparisons++;
      if (withSteps) {
        steps.push({ type: 'compare', indices: [minIndex, j] });
      }
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      swaps++;
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      if (withSteps) {
        steps.push({ type: 'swap', indices: [i, minIndex] });
      }
    }
    if (withSteps) {
      steps.push({ type: 'markSorted', index: i });
    }
  }

  const timeMs = now() - start;
  return { steps: withSteps ? steps : [], metrics: { comparisons, swaps, timeMs }, sortedArray: arr };
};

const insertionSort = (input: number[], withSteps: boolean): SortRun => {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const start = now();

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      if (withSteps) {
        steps.push({ type: 'compare', indices: [j, i] });
      }
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps++;
        if (withSteps) {
          steps.push({ type: 'overwrite', index: j + 1, value: arr[j] });
        }
        j -= 1;
      } else {
        break;
      }
    }
    arr[j + 1] = key;
    if (withSteps) {
      steps.push({ type: 'overwrite', index: j + 1, value: key });
      steps.push({ type: 'markSorted', index: i });
    }
  }

  if (withSteps) {
    for (let k = 0; k < arr.length; k++) {
      steps.push({ type: 'markSorted', index: k });
    }
  }

  const timeMs = now() - start;
  return { steps: withSteps ? steps : [], metrics: { comparisons, swaps, timeMs }, sortedArray: arr };
};

const mergeSort = (input: number[], withSteps: boolean): SortRun => {
  const arr = [...input];
  const aux = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const start = now();

  const merge = (left: number, mid: number, right: number) => {
    let i = left;
    let j = mid + 1;
    let k = left;

    while (i <= mid && j <= right) {
      comparisons++;
      if (withSteps) {
        steps.push({ type: 'compare', indices: [i, j] });
      }
      if (arr[i] <= arr[j]) {
        aux[k++] = arr[i++];
      } else {
        aux[k++] = arr[j++];
      }
    }
    while (i <= mid) {
      aux[k++] = arr[i++];
    }
    while (j <= right) {
      aux[k++] = arr[j++];
    }

    for (let idx = left; idx <= right; idx++) {
      arr[idx] = aux[idx];
      if (withSteps) {
        steps.push({ type: 'overwrite', index: idx, value: arr[idx] });
      }
    }
  };

  const divide = (left: number, right: number) => {
    if (left >= right) {
      if (withSteps) {
        steps.push({ type: 'markSorted', index: left });
      }
      return;
    }
    const mid = Math.floor((left + right) / 2);
    divide(left, mid);
    divide(mid + 1, right);
    merge(left, mid, right);
  };

  divide(0, arr.length - 1);
  if (withSteps) {
    for (let i = 0; i < arr.length; i++) {
      steps.push({ type: 'markSorted', index: i });
    }
  }

  const timeMs = now() - start;
  return { steps: withSteps ? steps : [], metrics: { comparisons, swaps, timeMs }, sortedArray: arr };
};

const quickSort = (input: number[], withSteps: boolean): SortRun => {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const start = now();

  const partition = (low: number, high: number) => {
    const pivot = arr[high];
    if (withSteps) {
      steps.push({ type: 'pivot', index: high });
    }
    let i = low;
    for (let j = low; j < high; j++) {
      comparisons++;
      if (withSteps) {
        steps.push({ type: 'compare', indices: [j, high] });
      }
      if (arr[j] < pivot) {
        if (i !== j) {
          swaps++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          if (withSteps) {
            steps.push({ type: 'swap', indices: [i, j] });
          }
        }
        i++;
      }
    }
    swaps++;
    [arr[i], arr[high]] = [arr[high], arr[i]];
    if (withSteps) {
      steps.push({ type: 'swap', indices: [i, high] });
      steps.push({ type: 'markSorted', index: i });
    }
    return i;
  };

  const sort = (low: number, high: number) => {
    if (low >= high) {
      if (low === high && withSteps) {
        steps.push({ type: 'markSorted', index: low });
      }
      return;
    }
    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  };

  sort(0, arr.length - 1);
  if (withSteps) {
    for (let i = 0; i < arr.length; i++) {
      steps.push({ type: 'markSorted', index: i });
    }
  }

  const timeMs = now() - start;
  return { steps: withSteps ? steps : [], metrics: { comparisons, swaps, timeMs }, sortedArray: arr };
};
