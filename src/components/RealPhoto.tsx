import manifestRaw from '../data/imageManifest.json';

interface ImageEntry {
  width: number;
  height: number;
  fallback: string;
  avifSrcSet: string;
  webpSrcSet: string;
}

const manifest = manifestRaw as Record<string, ImageEntry>;

export type PhotoId = keyof typeof manifestRaw;

interface RealPhotoProps {
  id: PhotoId;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function RealPhoto({
  id,
  alt,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}: RealPhotoProps) {
  const entry = manifest[id];
  if (!entry) {
    return (
      <img
        src={`/images/${id}.jpg`}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  return (
    <picture>
      <source type="image/avif" srcSet={entry.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={entry.webpSrcSet} sizes={sizes} />
      <img
        src={entry.fallback}
        alt={alt}
        width={entry.width}
        height={entry.height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}
