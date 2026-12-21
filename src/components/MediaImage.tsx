import { useState } from 'react';
import { Store } from 'lucide-react';
import { isSafeImageSrc } from '../utils/imageUpload';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function MediaImage({ src, alt, className = '', fallbackLabel }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src || !isSafeImageSrc(src)) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Store className="w-7 h-7 mb-2 stroke-[1.5]" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-slate-500 text-center line-clamp-2">
            {fallbackLabel}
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
    />
  );
}
