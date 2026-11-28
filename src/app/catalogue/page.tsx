import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, FileText, ArrowRight } from 'lucide-react';
import { initialCatalogue } from '@/lib/data/store';

export default function CataloguePage() {
  const catalogues = [
    { title: '6 Realms', year: '2025', img: '/images/catalogue-6realms-book.png' },
    { title: 'In Harmony', year: '2024', img: '/images/exhibition-fragments-room.png' },
    { title: 'Layers', year: '2023', img: '/images/artwork-timeless-expression.png' },
    { title: 'Traditions Reimagined', year: '2022', img: '/images/artwork-silent-bloom.png' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER matching Page 7 */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              Archival Monographs
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
              Catalogue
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
              src="/images/catalogue-6realms-book.png"
              alt="6 Realms Catalogue 2025"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
              Featured Catalogue
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#242321] leading-tight">
              6 Realms
            </h2>
            <p className="font-editorial italic text-lg text-[#242321]/80">
              A celebration of contemporary art, 6 Realms brings together six distinguished artists in
              a vibrant exploration of optimism, warmth, and joy.
            </p>
            <p className="text-sm text-[#242321]/70 font-light leading-relaxed">
              Complete catalog featuring curatorial essays, color plates of all 32 exhibited works,
              artist interviews, and critical provenance documentation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="/The Art Edit Revised Design 2-1.pdf"
                download="6-Realms-Catalogue-2025.pdf"
                className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] text-xs uppercase tracking-widest inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
              <Link
                href="/exhibitions"
                className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-xs uppercase tracking-widest"
              >
                View Exhibition →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CATALOGUES GRID matching Page 7 */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#242321]/15">
          <h2 className="font-serif text-3xl text-[#242321]">Our Catalogues</h2>
          <span className="text-xs uppercase tracking-widest text-[#B88B4A]">Complete Archive</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {catalogues.map((cat, idx) => (
            <div key={idx} className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-200 art-card-shadow">
                <Image src={cat.img} alt={cat.title} fill className="object-cover" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-serif text-base text-[#242321]">{cat.title}</h3>
                <span className="text-[#242321]/60">({cat.year})</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
