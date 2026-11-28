'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Filter, ArrowUpDown } from 'lucide-react';
import ArtworkCard from '@/components/ui/ArtworkCard';
import { initialArtworks, fetchArtworks } from '@/lib/data/store';
import { Artwork } from '@/types/database';

const categories = [
  'All',
  'Paintings',
  'Sculptures',
  'Installations',
  'Drawings',
  'Photography',
  'Mixed Media',
  'Contemporary',
];

export default function ArtworksPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [allArtworks, setAllArtworks] = useState<Artwork[]>(initialArtworks);
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);

  useEffect(() => {
    fetchArtworks().then((data) => {
      if (data && data.length > 0) {
        setAllArtworks(data);
      }
    });
  }, []);

  useEffect(() => {
    let filtered = [...allArtworks];

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(
        (a) => a.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (sortBy === 'featured') {
      filtered.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
    } else if (sortBy === 'title') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => (b.year || '0').localeCompare(a.year || '0'));
    }

    setArtworks(filtered);
  }, [selectedCategory, sortBy, allArtworks]);

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER matching Page 4 */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              The Permanent & Exhibition Collection
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
              Artworks
            </h1>
            <p className="font-editorial italic text-2xl text-[#242321]/80">
              Explore our curated collection of contemporary and modern art.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-editorial italic text-4xl text-[#B88B4A]/60">Art for tomorrow</span>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SORT TOOLBAR matching Page 4 */}
      <section className="sticky top-20 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#242321]/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <span className="text-xs uppercase tracking-widest text-[#242321]/40 flex items-center gap-1 mr-2 hidden sm:flex">
              <Filter className="w-3.5 h-3.5" />
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#242321] text-[#FAF9F6] font-medium'
                    : 'bg-transparent text-[#242321]/70 hover:text-[#242321] hover:bg-[#F0EAE1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 self-end md:self-auto text-xs text-[#242321]/70">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#B88B4A]" />
            <span className="uppercase tracking-widest text-[10px]">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b border-[#242321]/30 py-1 text-xs text-[#242321] outline-none font-medium cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="featured">Featured</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </section>

      {/* 3. ARTWORKS GRID */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} aspect="square" />
          ))}
        </div>

        {artworks.length === 0 && (
          <div className="text-center py-24 text-[#242321]/60">
            <p className="font-serif text-2xl">No artworks found in this category.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="btn-gallery-primary bg-[#242321] text-[#FAF9F6] mt-4"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
