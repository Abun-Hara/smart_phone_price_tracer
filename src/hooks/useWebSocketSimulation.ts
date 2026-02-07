import { useEffect, useRef } from 'react';
import { usePhones } from '@/context/PhoneContext';
import { MOCK_PHONES } from '@/data/mockPhones';

const MIN_INTERVAL_MS = 3000;
const MAX_INTERVAL_MS = 8000;
const PRICE_VARIANCE_PERCENT = 2;

const PHONE_IDS = MOCK_PHONES.map((p) => p.id);

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function getNextInterval() {
  return randomInRange(MIN_INTERVAL_MS, MAX_INTERVAL_MS);
}

export function useWebSocketSimulation() {
  const { phones, updatePhonePrice } = usePhones();
  const phonesRef = useRef(phones);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  phonesRef.current = phones;

  useEffect(() => {
    function scheduleNext() {
      const delay = getNextInterval();
      timeoutRef.current = setTimeout(() => {
        const current = phonesRef.current;
        if (current.length === 0) {
          scheduleNext();
          return;
        }
        const id = PHONE_IDS[Math.floor(Math.random() * PHONE_IDS.length)];
        const phone = current.find((p) => p.id === id);
        if (!phone) {
          scheduleNext();
          return;
        }
        const variance = (phone.price * PRICE_VARIANCE_PERCENT) / 100;
        const delta = randomInRange(-variance, variance);
        const newPrice = Math.round(Math.max(1, phone.price + delta));
        if (newPrice !== phone.price) {
          updatePhonePrice(phone.id, newPrice);
        }
        scheduleNext();
      }, delay);
    }

    scheduleNext();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [updatePhonePrice]);
}
