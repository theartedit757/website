'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Download, ArrowRight, X, BookOpen, ExternalLink } from 'lucide-react';
import type { Catalogue } from '@/types/database';

interface CatalogueGalleryViewProps {
  catalogues: Catalogue[];
}

function getDownloadFilename(cat: Catalogue): string {
  const slug = cat.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${slug || 'catalogue'}-${cat.year || 'archive'}.pdf`;
}

export default function CatalogueGalleryView({ catalogues }: CatalogueGalleryViewProps) {
  const [previewCatalogue, setPreviewCatalogue] = useState<Catalogue | null>(null);

  const featuredCatalogue =
    catalogues.find((c) => c.is_featured) || catalogues[0] || null;

  const handleDownloadPdf = async (cat: Catalogue) => {
    const filename = getDownloadFilename(cat);
    try {
      const res = await fetch(cat.pdf_url);
      if (!res.ok) throw new Error('Fetch failed');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement('a');
      a.href = cat.pdf_url;
      a.download = filename;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 2. FEATURED CATALOGUE BAND (Matching PDF Page 7) */}
      {featuredCatalogue && (
        <section className="bg-[#F0EAE1] border-b border-[#242321]/10 py-14 sm:py-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Featured catalogue cover */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-64 sm:w-80 aspect-[4/5]">
                <Image
                  src={featuredCatalogue.cover_image}
                  alt={featuredCatalogue.title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>

            {/* Featured Catalogue Details */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#242321]/70 font-semibold block">
                Featured Catalogue
              </span>

              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#242321] leading-tight">
                {featuredCatalogue.title}
              </h2>

              <p className="text-sm sm:text-base text-[#242321]/80 font-light leading-relaxed max-w-lg">
                {featuredCatalogue.description}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => setPreviewCatalogue(featuredCatalogue)}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#242321] font-semibold border-b border-[#242321]/40 pb-1.5 hover:border-[#242321] transition-colors"
                >
                  <span>View Catalogue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadPdf(featuredCatalogue)}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#242321] font-semibold border-b border-[#242321]/40 pb-1.5 hover:border-[#242321] transition-colors"
                >
                  <span>Download PDF</span>
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. OUR CATALOGUES GRID (Matching PDF Page 7) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-baseline justify-between mb-10 pb-3 border-b border-[#242321]/10">
          <h2 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#242321]">
            Our Catalogues
          </h2>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#242321]/60">
            {catalogues.length} {catalogues.length === 1 ? 'Publication' : 'Publications'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {catalogues.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setPreviewCatalogue(cat)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setPreviewCatalogue(cat);
              }}
              className="group cursor-pointer space-y-3 text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
                <Image
                  src={cat.cover_image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-2 pt-1">
                <div>
                  <h3 className="font-serif text-lg text-[#242321] group-hover:text-[#604028] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#242321]/60">{cat.year}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#242321]/60 group-hover:text-[#242321] group-hover:translate-x-1 transition-all mt-1.5 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CATALOGUE PREVIEW & PDF VIEWER MODAL (Matching PDF Page 11) */}
      {previewCatalogue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-5xl h-[88vh] bg-[#FAF9F6] text-[#242321] border border-[#242321]/20 shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#F0EAE1] border-b border-[#242321]/10">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#604028]" />
                <div>
                  <h3 className="font-serif text-lg sm:text-xl text-[#242321] leading-tight">
                    {previewCatalogue.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
                    Digital Catalogue • {previewCatalogue.year}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(previewCatalogue)}
                  className="bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-4 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download PDF</span>
                </button>
                <a
                  href={previewCatalogue.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#242321]/30 hover:border-[#242321] text-[#242321] px-3 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCatalogue(null)}
                  className="p-1.5 text-[#242321]/60 hover:text-[#242321] transition-colors"
                  aria-label="Close catalogue preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Reader */}
            <div className="flex-1 bg-neutral-200 relative">
              <iframe
                src={previewCatalogue.pdf_url}
                title={previewCatalogue.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
