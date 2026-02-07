import { useMemo, useState, useCallback } from 'react';
import type { Phone, OperatingSystem } from '@/types/phone';

const ALL_OS: OperatingSystem[] = [
  'Android',
  'iOS',
  'HarmonyOS',
  'KaiOS',
  'Tizen',
  'Other',
];

export function useOsFilter(phones: Phone[]) {
  const [selectedOs, setSelectedOs] = useState<OperatingSystem | 'all'>('all');

  const filteredPhones = useMemo(() => {
    if (selectedOs === 'all') return phones;
    return phones.filter((p) => p.operatingSystem === selectedOs);
  }, [phones, selectedOs]);

  const selectOs = useCallback((os: OperatingSystem | 'all') => {
    setSelectedOs(os);
  }, []);

  return {
    selectedOs,
    selectOs,
    filteredPhones,
    osOptions: ['all', ...ALL_OS] as const,
  };
}
