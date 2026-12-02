'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  fetchArtworks,
  fetchArtists,
  fetchBlogs,
  fetchExhibitions,
  initialArtworks,
  initialArtists,
  initialBlogs,
  initialExhibitions,
} from '@/lib/data/store';
import type { Artwork, Artist, Blog, Exhibition } from '@/types/database';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);
  const [artists, setArtists] = useState<Artist[]>(initialArtists);
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [exhibitions, setExhibitions] = useState<Exhibition[]>(initialExhibitions);

  useEffect(() => {
    if (!isOpen) return;
    Promise.all([fetchArtworks(), fetchArtists(), fetchBlogs(), fetchExhibitions()])
      .then(([arts, artsts, blgs, exhs]) => {
        if (arts.length) setArtworks(arts);
        if (artsts.length) setArtists(artsts);
        if (blgs.length) setBlogs(blgs);
        if (exhs.length) setExhibitions(exhs);
      })
      .catch(() => {});
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredArtworks = q
    ? artworks.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.artist_name.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      )
    : [];

  const filteredArtists = q
    ? artists.filter((a) => a.name.toLowerCase().includes(q) || a.style?.toLowerCase().includes(q))
    : [];

  const filteredBlogs = q
    ? blogs.filter((b) => b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q))
    : [];

  const filteredExhibitions = q
    ? exhibitions.filter((e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q))
    : [];

  const hasResults =
    filteredArtworks.length > 0 ||
    filteredArtists.length > 0 ||
    filteredBlogs.length > 0 ||
    filteredExhibitions.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#FAF6F0] rounded-none border border-[#604028]/20 shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#604028]/15 bg-[#F6E9DC]">
          <Search className="w-5 h-5 text-[#604028]" />
          <input
            type="text"
            placeholder="Search artworks, artists, exhibitions, or articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-lg text-[#271D15] placeholder-[#271D15]/40 outline-none font-serif"
          />
          <button
            onClick={onClose}
            className="p-1 text-[#271D15]/60 hover:text-[#604028] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-[#271D15]/50">
              <p className="text-sm tracking-widest uppercase">Popular Curations</p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {['Untitled 01', 'Kapil Anant', '6 Realms', 'Blue Cityscape', 'Abstraction'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1 text-xs border border-[#604028]/20 hover:border-[#604028] text-[#604028] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="text-center py-12 text-[#271D15]/60">
              <p className="font-serif text-lg">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-[#271D15]/40 mt-1">Try searching by artist name, medium, or style.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredArtworks.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#604028] font-semibold mb-3">
                    Artworks ({filteredArtworks.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredArtworks.map((a) => (
                      <Link
                        key={a.id}
                        href={`/artworks/${a.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 p-2 hover:bg-[#E8D0C0]/40 transition-colors group"
                      >
                        <div className="w-12 h-12 relative bg-neutral-200 overflow-hidden flex-shrink-0">
                          <Image src={a.image_url} alt={a.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-base text-[#271D15] group-hover:text-[#604028] truncate">
                            {a.title}
                          </p>
                          <p className="text-xs text-[#271D15]/60">{a.artist_name} • {a.category}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#604028] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {filteredArtists.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#604028] font-semibold mb-3">
                    Artists ({filteredArtists.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredArtists.map((artist) => (
                      <Link
                        key={artist.id}
                        href={`/artists/${artist.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 p-2 hover:bg-[#E8D0C0]/40 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full relative overflow-hidden flex-shrink-0 bg-neutral-200">
                          <Image src={artist.photo_url} alt={artist.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-serif text-base text-[#271D15] group-hover:text-[#604028]">
                            {artist.name}
                          </p>
                          <p className="text-xs text-[#271D15]/60">{artist.title}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {filteredExhibitions.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#604028] font-semibold mb-3">
                    Exhibitions ({filteredExhibitions.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredExhibitions.map((exh) => (
                      <Link
                        key={exh.id}
                        href="/exhibitions"
                        onClick={onClose}
                        className="block p-2 hover:bg-[#E8D0C0]/40 transition-colors group"
                      >
                        <p className="text-xs uppercase tracking-widest text-[#604028]">
                          {exh.date_start} – {exh.date_end}
                        </p>
                        <p className="font-serif text-base text-[#271D15] group-hover:text-[#604028]">
                          {exh.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {filteredBlogs.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#604028] font-semibold mb-3">
                    Journal & Articles ({filteredBlogs.length})
                  </h4>
                  <div className="space-y-2">
                    {filteredBlogs.map((b) => (
                      <Link
                        key={b.id}
                        href={`/journal/${b.slug}`}
                        onClick={onClose}
                        className="block p-2 hover:bg-[#E8D0C0]/40 transition-colors group"
                      >
                        <p className="text-xs uppercase tracking-widest text-[#604028]">{b.category}</p>
                        <p className="font-serif text-base text-[#271D15] group-hover:text-[#604028]">
                          {b.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
