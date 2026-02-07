import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Phone } from '@/types/phone';
import { MOCK_PHONES } from '@/data/mockPhones';

interface PhoneContextValue {
  phones: Phone[];
  setPhones: React.Dispatch<React.SetStateAction<Phone[]>>;
  updatePhonePrice: (phoneId: string, newPrice: number) => void;
}

const PhoneContext = createContext<PhoneContextValue | null>(null);

export function PhoneProvider({ children }: { children: ReactNode }) {
  const [phones, setPhones] = useState<Phone[]>(() =>
    MOCK_PHONES.map((p) => ({ ...p }))
  );

  const updatePhonePrice = useCallback((phoneId: string, newPrice: number) => {
    setPhones((prev) =>
      prev.map((p) =>
        p.id === phoneId
          ? { ...p, previousPrice: p.price, price: newPrice }
          : p
      )
    );
  }, []);

  const value = useMemo<PhoneContextValue>(
    () => ({ phones, setPhones, updatePhonePrice }),
    [phones, updatePhonePrice]
  );

  return (
    <PhoneContext.Provider value={value}>{children}</PhoneContext.Provider>
  );
}

export function usePhones() {
  const ctx = useContext(PhoneContext);
  if (!ctx) throw new Error('usePhones must be used within PhoneProvider');
  return ctx;
}
