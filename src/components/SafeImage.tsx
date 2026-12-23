import { useEffect, useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt = '',
  className = '',
  fallbackLabel,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Visual illustration'}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-tint via-surface-container-low to-gold-tint/50 text-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-primary/60" aria-hidden="true">
          image
        </span>
        {(fallbackLabel || alt) && (
          <span className="font-label text-label-md font-bold text-primary/80 max-w-xs line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
