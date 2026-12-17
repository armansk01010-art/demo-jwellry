import React, { useState } from 'react';

interface ResponsiveImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[3/4]',
  eager = false,
  width,
  height,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || 'Image coming soon'}
        className={`${aspectClass} w-full bg-surface border border-line flex flex-col items-center justify-center p-6 text-center`}
      >
        <span className="font-serif text-lg text-charcoal/80 tracking-wide">
          Image Coming Soon
        </span>
        {alt && (
          <span className="text-xs text-muted mt-1 line-clamp-2 max-w-[24ch]">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
