'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Eye, X, ExternalLink } from 'lucide-react';
import { fetchCatalogues, initialCatalogue } from '@/lib/data/store';
import { Catalogue } from '@/types/database';

function getDownloadFilename(cat: Catalogue): string {
  const slug = cat.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${slug || 'catalogue'}-${cat.year || 'archive'}.pdf`;
}

export default function CataloguePage() {
  const [catalogues, setCatalogues] = useState<Catalogue[]>([initialCatalogue]);
  const [viewingCatalogue, setViewingCatalogue] = useState<Catalogue | null>(null);

  useEffect(() => {
    fetchCatalogues(false).then((list) => {
      if (list.length > 0) {
        setCatalogues(list);
      }
    });
  }, []);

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

  const featured = catalogues[0] || initialCatalogue;

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              Archival Monographs
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
              Catalogues
            </h1>
            <p className="font-editorial italic text-2xl text-[#242321]/80">
              Explore our curated publications that document our exhibitions and artists.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-editorial italic text-4xl text-[#B88B4A]/60">Art for tomorrow</span>
          </div>
        </div>

        {/* Featured Catalogue Box */}
        <div className="border border-[#242321]/15 bg-[#F0EAE1] p-8 lg:p-12 art-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] max-w-sm mx-auto w-full overflow-hidden art-card-shadow bg-neutral-200">
            <Image
              src={featured.cover_image || '/images/catalogue-6realms-book.png'}
              alt={featured.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
              Featured Catalogue ({featured.year})
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#242321] leading-tight">
              {featured.title}
            </h2>
            <p className="font-editorial italic text-lg text-[#242321]/80">
              {featured.description}
            </p>
            <p className="text-sm text-[#242321]/70 font-light leading-relaxed">
              Complete digital monograph featuring curatorial essays, color plates of exhibited works,
              artist interviews, and provenance documentation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setViewingCatalogue(featured)}
                className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] text-xs uppercase tracking-widest inline-flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                <span>View PDF</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPdf(featured)}
                className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-xs uppercase tracking-widest inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
              <Link
                href="/exhibitions"
                className="text-xs uppercase tracking-widest text-[#B88B4A] hover:text-[#242321] transition-colors px-2 py-2"
              >
                View Exhibition →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CATALOGUES GRID */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#242321]/15">
          <h2 className="font-serif text-3xl text-[#242321]">Our Catalogues</h2>
          <span className="text-xs uppercase tracking-widest text-[#B88B4A]">Complete Archive</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {catalogues.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between space-y-4 border border-[#242321]/10 bg-[#FAF9F6] p-4 art-card-shadow"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src={cat.cover_image || '/images/catalogue-6realms-book.png'}
                    alt={cat.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <h3 className="font-serif text-lg text-[#242321]">{cat.title}</h3>
                  <span className="text-[#242321]/60">({cat.year})</span>
                </div>
                <p className="text-xs text-[#242321]/70 font-light line-clamp-2">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#242321]/10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingCatalogue(cat)}
                  className="flex-1 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] py-2 px-3 text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(cat)}
                  className="flex-1 border border-[#242321]/30 hover:border-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-[#242321] py-2 px-3 text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. IN-PAGE PDF VIEWER MODAL */}
      {viewingCatalogue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-[#FAF9F6] border border-[#242321]/20 w-full max-w-5xl h-[88vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#242321]/10 bg-[#F0EAE1]">
              <div>
                <h3 className="font-serif text-xl text-[#242321]">{viewingCatalogue.title}</h3>
                <p className="text-[11px] uppercase tracking-widest text-[#B88B4A]">
                  Digital Catalogue ({viewingCatalogue.year})
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(viewingCatalogue)}
                  className="bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-4 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <a
                  href={viewingCatalogue.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#242321]/30 hover:border-[#242321] text-[#242321] px-3 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setViewingCatalogue(null)}
                  className="p-1.5 text-[#242321]/70 hover:text-[#242321]"
                  aria-label="Close PDF viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-neutral-200 relative">
              <iframe
                src={viewingCatalogue.pdf_url}
                title={viewingCatalogue.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
