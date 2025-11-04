import { useState, useEffect } from 'react';
import { X, Download, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface GalleryLightboxProps {
  images: { src: string; alt: string; credit: string; links?: { website?: string; kofi?: string } }[];
  initialIndex: number;
  onClose: () => void;
}

export default function GalleryLightbox({ images, initialIndex, onClose }: GalleryLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const currentImage = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [currentIndex]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentImage.src;
    link.download = `monster-ball-2025-${currentIndex + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white z-10"
        aria-label="Close lightbox"
      >
        <X size={24} />
      </button>

      {/* Previous Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToPrevious();
        }}
        className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
        aria-label="Previous image"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToNext();
        }}
        className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
        aria-label="Next image"
      >
        <ChevronRight size={32} />
      </button>

      {/* Image Container */}
      <div
        className="max-w-7xl max-h-[90vh] w-full h-full flex flex-col items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-full object-contain rounded-lg"
        />

        {/* Image Info & Actions */}
        <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 w-full max-w-2xl">
          <div className="text-white">
            <p className="font-semibold">{currentImage.credit}</p>
            <p className="text-sm text-white/70">
              Photo {currentIndex + 1} of {images.length}
            </p>
          </div>

          <div className="flex gap-2">
            {currentImage.links?.website && (
              <a
                href={currentImage.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors inline-flex items-center gap-2 text-sm font-semibold"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={16} />
                Website
              </a>
            )}
            {currentImage.links?.kofi && (
              <a
                href={currentImage.links.kofi}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors inline-flex items-center gap-2 text-sm font-semibold"
                onClick={(e) => e.stopPropagation()}
              >
                ☕ Support
              </a>
            )}
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors inline-flex items-center gap-2 text-sm font-semibold"
            >
              <Download size={16} />
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
