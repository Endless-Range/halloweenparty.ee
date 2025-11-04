import { useState } from 'react';
import GalleryLightbox from './GalleryLightbox';

interface Photo {
  src: string;
  filename: string;
}

interface Metadata {
  professional: {
    photographer: string;
    website: string;
    kofi: string;
  };
  community: Array<{
    name: string;
    link?: string;
  }>;
}

interface Translations {
  professionalTitle: string;
  professionalBy: string;
  visitWebsite: string;
  buyMeCoffee: string;
  supportTitle: string;
  supportDescription: string;
  supportCTA: string;
  communityTitle: string;
  communitySharedBy: string;
}

interface GalleryGridProps {
  professionalPhotos: Photo[];
  communityPhotos: Photo[];
  metadata: Metadata;
  translations: Translations;
}

export default function GalleryGrid({ professionalPhotos, communityPhotos, metadata, translations }: GalleryGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxType, setLightboxType] = useState<'professional' | 'community'>('professional');

  const openLightbox = (index: number, type: 'professional' | 'community') => {
    setLightboxIndex(index);
    setLightboxType(type);
    setLightboxOpen(true);
  };

  const professionalImages = professionalPhotos.map((photo, index) => ({
    src: photo.src.src,
    alt: `Professional photo ${index + 1} ${translations.professionalBy} ${metadata.professional.photographer}`,
    credit: `${translations.professionalBy} ${metadata.professional.photographer}`,
    links: {
      website: metadata.professional.website,
      kofi: metadata.professional.kofi,
    },
  }));

  const communityImages = communityPhotos.map((photo, index) => ({
    src: photo.src.src,
    alt: `Community photo ${index + 1}`,
    credit: `${translations.communitySharedBy} ${metadata.community.map(c => c.name).join(', ')}`,
  }));

  return (
    <>
      {/* Professional Photos Section */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          {/* Photographer Attribution */}
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-12 max-w-4xl mx-auto border border-border/50 shadow-lg">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 flex items-center justify-center gap-3 gradient-text">
                <span className="text-4xl">📸</span>
                {translations.professionalTitle}
              </h2>
              <p className="text-xl mb-6 text-muted-foreground">
                {translations.professionalBy} {metadata.professional.photographer}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={metadata.professional.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero px-6 py-2 inline-flex items-center gap-2"
                >
                  {translations.visitWebsite}
                </a>
                <a
                  href={metadata.professional.kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero px-6 py-2 inline-flex items-center gap-2"
                >
                  {translations.buyMeCoffee}
                </a>
              </div>
            </div>
          </div>

          {/* Professional Photos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {professionalPhotos.map((photo, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index, 'professional')}
                className="group relative aspect-square overflow-hidden rounded-lg bg-muted hover:opacity-90 transition-opacity cursor-pointer"
              >
                <img
                  src={photo.src.src}
                  alt={`Professional photo ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-semibold">
                    {metadata.professional.photographer}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Support Anna CTA */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-lg text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 gradient-text">
                {translations.supportTitle}
              </h3>
              <p className="text-muted-foreground mb-6">
                {translations.supportDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={metadata.professional.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero px-8 py-3 inline-flex items-center justify-center gap-2"
                >
                  {translations.visitWebsite}
                </a>
                <a
                  href={metadata.professional.kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero px-8 py-3 inline-flex items-center justify-center gap-2"
                >
                  {translations.supportCTA}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Photos Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-halloween gradient-text mb-4">
              {translations.communityTitle}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {translations.communitySharedBy} {metadata.community.map((c) => c.name).join(', ')}
            </p>
          </div>

          {/* Community Photos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {communityPhotos.map((photo, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index, 'community')}
                className="group relative aspect-square overflow-hidden rounded-lg bg-muted hover:opacity-90 transition-opacity cursor-pointer"
              >
                <img
                  src={photo.src.src}
                  alt={`Community photo ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-semibold">Community</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <GalleryLightbox
          images={lightboxType === 'professional' ? professionalImages : communityImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
