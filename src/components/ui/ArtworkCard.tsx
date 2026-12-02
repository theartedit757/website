'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Eye } from 'lucide-react';
import { Artwork } from '@/types/database';
import EnquireModal from './EnquireModal';

interface ArtworkCardProps {
  artwork: Artwork;
  aspect?: 'square' | 'portrait' | 'landscape';
}

export default function ArtworkCard({ artwork, aspect = 'portrait' }: ArtworkCardProps) {
  const [isEnquireOpen, setIsEnquireOpen] = useState(false);

  const aspectClass =
    aspect === 'square'
      ? 'aspect-square'
      : aspect === 'landscape'
      ? 'aspect-[4/3]'
      : 'aspect-[3/4]';

  return (
    <>
      <div className="group flex flex-col bg-transparent">
        {/* Artwork Image Container */}
        <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#E8D0C0]/50 art-card-shadow`}>
          <Image
            src={artwork.image_url}
            alt={artwork.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Link
              href={`/artworks/${artwork.slug}`}
              className="px-3 py-2 bg-[#F6E9DC] text-[#271D15] text-xs uppercase tracking-wider font-medium hover:bg-white transition-colors flex items-center gap-1 shadow-md"
            >
              <Eye className="w-3.5 h-3.5" /> View
            </Link>
            <button
              onClick={() => setIsEnquireOpen(true)}
              className="px-3 py-2 bg-[#604028] text-[#F6E9DC] text-xs uppercase tracking-wider font-medium hover:bg-[#4E331F] transition-colors shadow-md"
            >
              Enquire
            </button>
          </div>
          {artwork.category && (
            <span className="absolute top-3 left-3 bg-[#FAF6F0]/90 backdrop-blur-sm px-2 py-0.5 text-[10px] uppercase tracking-widest text-[#604028] font-medium">
              {artwork.category}
            </span>
          )}
        </div>

        {/* Card Details */}
        <div className="pt-4 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-serif text-lg text-[#271D15] group-hover:text-[#604028] transition-colors leading-snug">
              <Link href={`/artworks/${artwork.slug}`}>{artwork.title}</Link>
            </h3>
            <Link
              href={`/artists/${artwork.artist_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
              className="text-xs text-[#271D15]/60 hover:text-[#B88B4A] hover:underline mt-0.5 inline-block"
            >
              {artwork.artist_name}
            </Link>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs border-t border-[#604028]/10 pt-2.5">
            <span className="text-[#604028] font-medium tracking-wide">{artwork.price_text}</span>
            <button
              onClick={() => setIsEnquireOpen(true)}
              className="text-[#271D15]/70 hover:text-[#604028] flex items-center gap-1 transition-colors group-hover:translate-x-0.5 duration-200"
            >
              <span>On Request</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <EnquireModal
        isOpen={isEnquireOpen}
        onClose={() => setIsEnquireOpen(false)}
        artworkTitle={artwork.title}
        artistName={artwork.artist_name}
        artworkId={artwork.id}
      />
    </>
  );
}
