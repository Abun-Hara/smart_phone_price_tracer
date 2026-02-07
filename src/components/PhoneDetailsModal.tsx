import { useEffect, useMemo, useState } from 'react';
import type { Phone } from '@/types/phone';
import ImageLightbox from './ImageLightbox';
import { formatEtbAmount, formatEtbFromUsd, usdToEtb } from '@/utils/currency';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { createPortal } from 'react-dom';

export function PhoneDetailsModal({ phone, allPhones = [], onClose }: { phone: Phone; allPhones?: Phone[]; onClose: () => void; }) {
  const [current, setCurrent] = useState<Phone>(phone);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // related phones: prefer same brand, fallback to same OS
  const related = useMemo(() => {
    const sameBrand = allPhones.filter((p) => p.brand === current.brand && p.id !== current.id);
    if (sameBrand.length > 0) return sameBrand;
    return allPhones.filter((p) => p.operatingSystem === current.operatingSystem && p.id !== current.id);
  }, [allPhones, current]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-[80vw] h-[80vh] p-6 sm:p-8 overflow-auto border shadow-2xl"
        style={{
          backgroundColor: 'rgba(22, 30, 45, 0.96)',
          borderColor: 'rgba(148, 163, 184, 0.25)',
          borderRadius: '24px'
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full border flex items-center justify-center transition-colors shadow-lg"
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.98)',
            borderColor: 'rgba(148, 163, 184, 0.45)',
            color: '#f8fafc'
          }}
        >
          <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
        </button>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-100">
                {current.brand} {current.name}
              </h3>
              <p className="text-sm text-slate-300 mt-2">
                {current.description}
              </p>
              {/* cameraDescription removed per UX request; numeric camera details shown below */}

              {(current.backCameraMP !== undefined || current.frontCameraMP !== undefined || current.cameraCount !== undefined) && (
                <div className="mt-3 text-sm text-slate-200">
                  <div className="font-semibold text-xs uppercase tracking-wide text-slate-300">Camera details</div>
                  <div className="text-xs mt-1 text-slate-300">
                    <span className="mr-3">Back: {current.backCameraMP ?? '--'} MP</span>
                    <span className="mr-3">Front: {current.frontCameraMP ?? '--'} MP</span>
                    <span className="italic">{(() => {
                      const c = current.cameraCount;
                      if (!c) return '--';
                      if (c === 1) return 'Unique camera';
                      if (c === 2) return 'Dual camera';
                      if (c === 3) return 'Tri camera';
                      return `${c}-camera`;
                    })()}</span>
                  </div>
                </div>
              )}

              <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-slate-400">RAM</div>
                  <div className="font-semibold text-slate-100">{current.specs?.ram ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Battery</div>
                  <div className="font-semibold text-slate-100">{current.specs?.battery ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Storage</div>
                  <div className="font-semibold text-slate-100">{current.specs?.storage ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Screen</div>
                  <div className="font-semibold text-slate-100">{current.specs?.screenSize ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Weight</div>
                  <div className="font-semibold text-slate-100">{current.specs?.weight ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Charger</div>
                  <div className="font-semibold text-slate-100">{current.specs?.chargerType ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Network</div>
                  <div className="font-semibold text-slate-100">{current.specs?.network ?? '--'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Release year</div>
                  <div className="font-semibold text-slate-100">{current.releaseYear ?? '--'}</div>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              {((current.images && current.images.length > 0) || current.imageUrl) && (
                <div className="relative w-40 h-40 bg-white rounded-xl p-2 shadow-lg">
                  <img
                    src={current.images?.[imageIndex] ?? current.imageUrl}
                    alt={current.name}
                    className="w-full h-full object-cover rounded-lg cursor-zoom-in"
                    onClick={() => setLightboxOpen(true)}
                  />
                  {(current.images && current.images.length > 1) && (
                    <div className="absolute inset-0 flex items-center justify-between px-1">
                      <button
                        onClick={() => setImageIndex((i) => (i - 1 + current.images!.length) % current.images!.length)}
                        className="w-7 h-7 bg-black/40 text-white rounded-full flex items-center justify-center"
                        aria-label="Previous image"
                      >
                        &lt;
                      </button>
                      <button
                        onClick={() => setImageIndex((i) => (i + 1) % current.images!.length)}
                        className="w-7 h-7 bg-black/40 text-white rounded-full flex items-center justify-center"
                        aria-label="Next image"
                      >
                        &gt;
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            {lightboxOpen && (
              <ImageLightbox
                images={current.images && current.images.length > 0 ? current.images : (current.imageUrl ? [current.imageUrl] : [])}
                initialIndex={imageIndex}
                onClose={() => setLightboxOpen(false)}
              />
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-slate-100">
              {formatEtbFromUsd(current.price)}
            </div>
            <a
              href={`https://www.amazon.com/s?k=${encodeURIComponent(`${current.brand} ${current.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              <FontAwesomeIcon icon={faCartShopping} className="w-4 h-4" />
              Buy Now
            </a>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 mb-3">Related phones</h4>
            {related.length === 0 ? (
              <p className="text-sm text-slate-400">No related phones found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((r) => {
                  const diff = r.price - current.price;
                  const diffEtb = Math.round(usdToEtb(diff));
                  const diffLabel = diffEtb === 0
                    ? 'same price'
                    : `${diffEtb > 0 ? '+' : '-'}${formatEtbAmount(Math.abs(diffEtb))}`;
                  return (
                    <div key={r.id} className="border border-slate-700/60 bg-slate-900/40 rounded-2xl p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-slate-100">{r.name}</div>
                          <div className="text-xs text-slate-400">{r.brand}</div>
                          <div className="mt-2 text-sm font-semibold text-slate-100">
                            {formatEtbFromUsd(r.price)}
                          </div>
                          <div className="text-xs text-slate-400">{diffLabel}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setCurrent(r);
                              setImageIndex(0);
                            }}
                            className="px-3 py-1 text-xs bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors"
                          >
                            View
                          </button>
                          <a
                            href={`https://www.amazon.com/s?k=${encodeURIComponent(`${r.brand} ${r.name}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 text-xs bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                          >
                            Buy
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default PhoneDetailsModal;
