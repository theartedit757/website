'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { Artwork } from '@/types/database';
import { initialArtworks } from '@/lib/data/store';

interface ArtworkCarouselProps {
  artworks?: Artwork[];
}

export default function ArtworkCarousel({ artworks }: ArtworkCarouselProps) {
  const sourceList = (artworks && artworks.length > 0 ? artworks : initialArtworks).slice(0, 6);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || sourceList.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % sourceList.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, sourceList.length]);

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev - 1 + sourceList.length) % sourceList.length);
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev + 1) % sourceList.length);
  };

  return (
    <div
      className="relative w-full h-[65vh] sm:h-[75vh] md:h-[82vh] overflow-hidden bg-[#1A130E] group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {sourceList.map((slide, idx) => {
        const isActive = idx === currentIdx;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.image_url}
              alt={slide.title}
              fill
              priority={idx === 0}
              className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E] via-black/20 to-black/30" />

            <div className="absolute bottom-8 left-6 sm:left-12 max-w-xl text-[#FAF9F6] space-y-2 z-20">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8D0C6] font-medium bg-[#242321]/60 px-2.5 py-1 backdrop-blur-sm">
                Moving Artwork Collection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide leading-tight drop-shadow-md">
                {slide.title}
              </h2>
              <p className="font-editorial italic text-lg sm:text-xl text-[#F0EAE1]/90">
                by {slide.artist_name} • {slide.year || '2025'}
              </p>
              <div className="pt-2">
                <Link
                  href={`/artworks/${slide.slug}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#FAF9F6] bg-[#604028]/85 hover:bg-[#604028] px-5 py-2.5 backdrop-blur-sm transition-all"
                >
                  <span>Explore Artwork</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Manual Arrow Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#604028] text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
        aria-label="Previous artwork"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#604028] text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
        aria-label="Next artwork"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Progress Indicators */}
      <div className="absolute bottom-6 right-6 sm:right-12 z-20 flex items-center gap-2">
        {sourceList.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            className={`transition-all duration-300 ${
              idx === currentIdx
                ? 'w-8 h-1 bg-[#FAF9F6]'
                : 'w-2 h-1 bg-[#FAF9F6]/40 hover:bg-[#FAF9F6]/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
