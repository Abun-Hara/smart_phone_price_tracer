import { OsIcon } from './OsIcon';
import { PriceChange } from './PriceChange';
import PhoneDetailsModal from './PhoneDetailsModal';
import ImageLightbox from './ImageLightbox';
import { useState } from 'react';
import { usePhones } from '@/context/PhoneContext';
import type { Phone, PriceChangeDirection } from '@/types/phone';
import { formatEtbFromUsd } from '@/utils/currency';

function getPriceDirection(phone: Phone): PriceChangeDirection {
  if (phone.price > phone.previousPrice) return 'up';
  if (phone.price < phone.previousPrice) return 'down';
  return 'unchanged';
}

interface PhoneCardProps {
  phone: Phone;
}

export function PhoneCard({ phone }: PhoneCardProps) {
  const direction = getPriceDirection(phone);
  const [open, setOpen] = useState(false);
  const { phones: allPhones } = usePhones();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <article
      className="card card-hover rounded-2xl shadow-lg border p-4 sm:p-5"
      data-testid={`phone-${phone.id}`}
      style={{
        // Use CSS variables for better theming
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--border-color)'
      }}
    >
      {phone.imageUrl && (
        <div className="w-full rounded-xl mb-4 bg-tertiary p-2 sm:p-3">
          <img
            src={phone.imageUrl}
            alt={phone.name}
            className="w-full h-48 sm:h-56 object-contain rounded-lg mx-auto cursor-pointer"
            onClick={() => setLightboxOpen(true)}
            style={{
              backgroundColor: 'var(--bg-tertiary)'
            }}
          />
        </div>
      )}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <OsIcon
              os={phone.operatingSystem}
              className="w-5 h-5 text-primary-500 shrink-0"
            />
            <span className="text-xs font-medium text-text-tertiary uppercase tracking-wide">
              {phone.operatingSystem}
            </span>
          </div>
          <h3 className="font-semibold text-text-primary text-lg sm:text-xl truncate">
            {phone.name}
          </h3>
          <p className="text-sm text-text-secondary mt-1">
            {phone.brand}
          </p>
          {phone.description && (
            <p className="text-sm text-text-secondary mt-2 max-h-16 overflow-hidden line-clamp-3">
              {phone.description}
            </p>
          )}
          {/* cameraDescription removed from card view; details modal shows numeric specs */}
        </div>
        <div className="flex flex-col items-end shrink-0 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <PriceChange direction={direction} className="w-4 h-4" />
            <span className="text-lg sm:text-xl font-bold text-text-primary">
              {formatEtbFromUsd(phone.price)}
            </span>
          </div>
          {direction !== 'unchanged' && (
            <span className="text-xs text-text-tertiary mt-1">
              was {formatEtbFromUsd(phone.previousPrice)}
            </span>
          )}
          <div className="flex flex-col sm:flex-row gap-2 mt-4 w-full sm:w-auto">
            <button
              onClick={() => setOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Details
            </button>
            <a
              href={`https://www.amazon.com/s?k=${encodeURIComponent(`${phone.brand} ${phone.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium"
            >
              Buy
            </a>
          </div>
          {open && (
            <PhoneDetailsModal phone={phone} allPhones={allPhones} onClose={() => setOpen(false)} />
          )}
          {lightboxOpen && (
            <ImageLightbox
              images={(phone.images && phone.images.length > 0) ? phone.images : (phone.imageUrl ? [phone.imageUrl] : [])}
              initialIndex={0}
              onClose={() => setLightboxOpen(false)}
            />
          )}
        </div>
      </div>
    </article>
  );
}
