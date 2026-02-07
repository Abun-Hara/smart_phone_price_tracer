import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown, faMinus } from '@fortawesome/free-solid-svg-icons';
import type { PriceChangeDirection } from '@/types/phone';

interface PriceChangeProps {
  direction: PriceChangeDirection;
  className?: string;
}

const config: Record<
  PriceChangeDirection,
  { icon: typeof faArrowUp; color: string; label: string }
> = {
  up: { icon: faArrowUp, color: 'text-red-600 dark:text-red-400', label: 'Price increased' },
  down: { icon: faArrowDown, color: 'text-emerald-600 dark:text-emerald-400', label: 'Price decreased' },
  unchanged: { icon: faMinus, color: 'text-slate-400 dark:text-slate-500', label: 'No change' },
};

export function PriceChange({ direction, className = '' }: PriceChangeProps) {
  const { icon, color, label } = config[direction];
  return (
    <FontAwesomeIcon
      icon={icon}
      className={`${color} ${className}`}
      title={label}
    />
  );
}
