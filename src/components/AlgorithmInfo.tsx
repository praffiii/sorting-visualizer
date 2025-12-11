import { AlgorithmKey, ALGORITHM_COMPLEXITY } from '../lib/sorting';

interface AlgorithmInfoProps {
  algorithm: AlgorithmKey;
}

const AlgorithmInfo = ({ algorithm }: AlgorithmInfoProps) => {
  const info = ALGORITHM_COMPLEXITY[algorithm];

  return (
    <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm space-y-3">
      <div>
        <p className="text-sm font-semibold text-stone-500 uppercase tracking-[0.08em]">
          Algorithm Info
        </p>
        <p className="text-xl font-semibold text-stone-900 mt-1">{info.name}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <Info label="Best" value={info.best} />
        <Info label="Average" value={info.average} />
        <Info label="Worst" value={info.worst} />
        <Info label="Space" value={info.space} />
      </div>
    </div>
  );
};

const Info = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
    <p className="text-xs uppercase tracking-wide text-stone-500">{label}</p>
    <p className="text-base font-semibold text-stone-900">{value}</p>
  </div>
);

export default AlgorithmInfo;
