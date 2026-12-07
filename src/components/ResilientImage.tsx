import { useEffect, useMemo, useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * If a Cloudinary transformed URL fails for any reason, derive the direct
 * untransformed Cloudinary URL automatically as a safety fallback.
 */
function deriveCloudinaryOriginal(url: string): string | null {
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return null;
  }
  const match = url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:[^/]+\/)(v\d+\/.+)$/);
  if (!match) return null;
  return `${match[1]}${match[2]}`;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
  fetchPriority,
}: ResilientImageProps) {
  const candidates = useMemo(() => {
    const list: string[] = [];
    if (src) list.push(src);
    if (fallbackSrc && !list.includes(fallbackSrc)) {
      list.push(fallbackSrc);
    }
    const derived = deriveCloudinaryOriginal(src);
    if (derived && !list.includes(derived)) {
      list.push(derived);
    }
    return list;
  }, [src, fallbackSrc]);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCandidateIndex(0);
    setFailed(false);
  }, [src, fallbackSrc]);

  const activeSrc = candidates[candidateIndex] || src;

  const handleError = () => {
    if (candidateIndex + 1 < candidates.length) {
      setCandidateIndex((prev) => prev + 1);
      return;
    }
    setFailed(true);
  };

  if (failed || !activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#171717] via-[#12100C] to-[#090909] p-6 text-center ${className}`}
      >
        <Camera className="h-7 w-7 text-[#D6B77A]/70 mb-3" aria-hidden="true" />
        <p className="font-serif-luxury text-sm text-[#F8F5EF]/90">
          {fallbackTitle || 'Just A Click Photography'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={handleError}
      className={`bg-[#111111] ${className}`}
    />
  );
}
