import { PhoneCard } from './PhoneCard';
import type { Phone } from '@/types/phone';

interface PhoneListProps {
  phones: Phone[];
}

export function PhoneList({ phones }: PhoneListProps) {
  if (phones.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500 dark:text-slate-400">
        <p className="text-lg">No phones match the selected filter.</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 list-none p-0 m-0">
      {phones.map((phone) => (
        <li key={phone.id}>
          <PhoneCard phone={phone} />
        </li>
      ))}
    </ul>
  );
}
