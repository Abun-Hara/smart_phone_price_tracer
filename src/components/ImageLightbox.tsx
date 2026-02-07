import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

interface Props {
  images: string[];
  initialIndex?: number;
  onClose: () => void;
}

export function ImageLightbox({ images, initialIndex = 0, onClose }: Props) {
  const [index, setIndex] = useState(initialIndex);
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIndex(initialIndex);
    setIsLoaded(false);
    setImageDimensions({ width: 0, height: 0 });
  }, [initialIndex, images]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose, index]);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === containerRef.current) onClose();
  }

  function handleImageLoad() {
    if (imgRef.current) {
      const img = imgRef.current;
      setImageDimensions({
        width: img.naturalWidth,
        height: img.naturalHeight
      });
      setIsLoaded(true);
    }
  }

  if (!images || images.length === 0) return null;

  const lightbox = (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 sm:p-6 lg:p-8"
      onClick={handleBackdropClick}
      ref={containerRef}
      style={{ backgroundColor: 'rgba(0,0,0,0.92)' }}
    >
      <div className="relative flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
          aria-label="Close"
        >
          <FontAwesomeIcon icon={faTimes} className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        <img
          ref={imgRef}
          src={images[index]}
          alt={`Image ${index + 1}`}
          className={`max-h-[85vh] max-w-[95vw] object-contain transition-all duration-300 ease-out ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          onLoad={handleImageLoad}
          style={{
            transform: isLoaded ? 'scale(1)' : 'scale(0.95)',
            transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
          }}
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 sm:p-3 rounded-full transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Previous"
              style={{
                minWidth: '40px',
                minHeight: '40px'
              }}
            >
              <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 sm:p-3 rounded-full transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Next"
              style={{
                minWidth: '40px',
                minHeight: '40px'
              }}
            >
              <FontAwesomeIcon icon={faChevronRight} className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, imgIndex) => (
              <button
                key={imgIndex}
                onClick={() => setIndex(imgIndex)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                  imgIndex === index 
                    ? 'bg-white scale-125' 
                    : 'bg-white/60 hover:bg-white/80 scale-100'
                }`}
                aria-label={`Go to image ${imgIndex + 1}`}
                style={{
                  minWidth: imgIndex === index ? '8px' : '8px',
                  minHeight: imgIndex === index ? '8px' : '8px'
                }}
              />
            ))}
          </div>
        )}

        <div className="absolute top-2 left-2 text-white text-xs sm:text-sm bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">
          {index + 1} / {images.length}
          {imageDimensions.width > 0 && (
            <span className="ml-2 text-white/80">
              {imageDimensions.width} × {imageDimensions.height}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(lightbox, document.body);
}

export default ImageLightbox;
