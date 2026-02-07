import { OsIcon } from './OsIcon';
import type { OperatingSystem } from '@/types/phone';

const ALL_OS: OperatingSystem[] = [
  'Android',
  'iOS',
  'HarmonyOS',
  'KaiOS',
  'Tizen',
  'Other',
];

interface OsFilterProps {
  selectedOs: OperatingSystem | 'all';
  onSelect: (os: OperatingSystem | 'all') => void;
}

export function OsFilter({ selectedOs, onSelect }: OsFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`
          px-4 py-2 rounded-xl font-medium text-sm transition-all
          flex items-center gap-2
          ${
            selectedOs === 'all'
              ? 'bg-primary-600 text-white shadow-md ring-2 ring-primary-400'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }
        `}
      >
        All
      </button>
      {ALL_OS.map((os) => {
        const isSelected = selectedOs === os;
        return (
          <button
            key={os}
            type="button"
            onClick={() => onSelect(os)}
            className={`
              px-4 py-2 rounded-xl font-medium text-sm transition-all
              flex items-center gap-2
              ${
                isSelected
                  ? 'bg-primary-600 text-white shadow-md ring-2 ring-primary-400'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
              }
            `}
          >
            <OsIcon os={os} className="w-4 h-4" />
            {os}
          </button>
        );
      })}
    </div>
  );
}
