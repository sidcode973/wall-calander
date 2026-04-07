'use client';
import React, { useRef, useEffect } from 'react';
import { MONTHS } from '@/lib/months';
import { ThemeColors } from '@/hooks/useThemeColor';

interface Props {
  month: number;
  year: number;
  imageUrl: string;
  theme: ThemeColors;
  onImageLoad: (img: HTMLImageElement) => void;
}

export default function CalendarHeader({ month, year, imageUrl, theme, onImageLoad }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      onImageLoad(img);
    }
  }, [imageUrl, onImageLoad]);

  return (
    <div className="relative overflow-hidden" style={{ height: '220px' }}>
      {/* Spiral binding */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-center gap-[11px] pt-1 pb-1"
        style={{ background: 'rgba(0,0,0,0.18)', backdropFilter: 'blur(2px)' }}>
        {Array.from({ length: 22 }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-4 rounded-t-full border-2"
            style={{ borderColor: '#aaa', borderBottomColor: 'transparent', borderBottom: 'none' }}
          />
        ))}
        {/* Center hook */}
        <div className="absolute top-[-4px] left-1/2 -translate-x-1/2 w-5 h-3 rounded-t-full border-[3px]"
          style={{ borderColor: '#888', borderBottom: 'none' }} />
      </div>

      {/* Hero image */}
      <img
        ref={imgRef}
        src={imageUrl}
        alt={`${MONTHS[month]} ${year}`}
        crossOrigin="anonymous"
        className="w-full h-full object-cover transition-opacity duration-500"
        onLoad={(e) => onImageLoad(e.currentTarget)}
        style={{ opacity: 1 }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%)' }} />

      {/* Chevron bottom cut */}
      <svg
        className="absolute bottom-[-1px] left-0 right-0 w-full"
        height="44"
        viewBox="0 0 900 44"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon points="0,44 450,0 900,44" className="fill-white dark:fill-gray-900" />
      </svg>

      {/* Accent color band from theme */}
      <div
        className="absolute bottom-0 left-0"
        style={{
          width: '45%',
          height: '52px',
          clipPath: 'polygon(0 100%, 100% 100%, 70% 0, 0 0)',
          background: theme.accent,
          opacity: 0.88,
        }}
      />

      {/* Month / Year badge */}
      <div className="absolute bottom-10 right-5 text-right text-white drop-shadow-lg">
        <p className="text-xs tracking-[3px] font-light opacity-90">{year}</p>
        <p className="text-2xl tracking-[4px] font-semibold uppercase" style={{ fontFamily: 'var(--font-display)' }}>
          {MONTHS[month]}
        </p>
      </div>
    </div>
  );
}
