import React, { useState } from 'react';
import { Sun } from 'lucide-react';

interface GuideImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export const GuideImage: React.FC<GuideImageProps> = ({
  src,
  alt,
  caption,
  className = 'w-full h-64 sm:h-72 object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div
          className={`${className} flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-amber-50/50 to-slate-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 px-6 text-center`}
        >
          <Sun className="w-10 h-10 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 max-w-md">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
