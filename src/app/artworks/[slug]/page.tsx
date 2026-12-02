import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { serverGetArtworkBySlug, serverGetArtworks, serverGetArtists } from '@/lib/data/server-store';
import EnquireButton from './EnquireButton';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArtworkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const artwork = await serverGetArtworkBySlug(slug);

  if (!artwork) {
    notFound();
  }

  const [{ data: allArtworks }, { data: allArtists }] = await Promise.all([
    serverGetArtworks(),
    serverGetArtists(),
  ]);
  const linkedArtist = allArtists.find(
    (a) =>
      (artwork.artist_id && a.id === artwork.artist_id) ||
      a.name.toLowerCase().trim() === artwork.artist_name.toLowerCase().trim()
  );
  const artistProfileUrl = linkedArtist
    ? `/artists/${linkedArtist.slug}`
    : `/artists/${artwork.artist_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
  const relatedArtworks = allArtworks
    .filter((a) => a.id !== artwork.id && (a.category === artwork.category || a.artist_name === artwork.artist_name))
    .slice(0, 3);

  return (
    <div className="w-full min-h-screen py-12 px-6 max-w-7xl mx-auto">
      {/* Breadcrumb Navigation */}
      <div className="mb-8 flex items-center gap-2 text-xs uppercase tracking-widest text-[#271D15]/60">
        <Link href="/artworks" className="hover:text-[#604028] flex items-center gap-1 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Artworks</span>
        </Link>
        <span>/</span>
        <span>{artwork.category}</span>
        <span>/</span>
        <span className="text-[#604028] font-medium truncate">{artwork.title}</span>
      </div>

      {/* Main Artwork Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: High-Res Artwork Frame */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] w-full bg-[#E8D0C0]/50 overflow-hidden art-card-shadow border border-[#604028]/10">
            <Image
              src={artwork.image_url}
              alt={artwork.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-[#271D15]/60 px-2">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#604028]" />
              Authentic Original Masterwork
            </span>
            <span>Includes Certificate of Authenticity</span>
          </div>
        </div>

        {/* Right: Curatorial Information & Acquisition */}
        <div className="lg:col-span-5 space-y-8 bg-[#FAF6F0] p-8 border border-[#604028]/15 art-card-shadow">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#604028] font-semibold">
              {artwork.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#271D15] mt-1 leading-tight">
              {artwork.title}
            </h1>
            <p className="font-serif text-lg text-[#604028] italic mt-1">
              by <Link href={artistProfileUrl} className="hover:underline">{artwork.artist_name}</Link>
            </p>
          </div>

          {/* Pricing & Status */}
          <div className="border-y border-[#604028]/15 py-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#271D15]/50 block">
                Acquisition
              </span>
              <span className="font-serif text-2xl text-[#271D15] font-medium">
                {artwork.price_text}
              </span>
            </div>
            <span className="px-3 py-1 text-xs uppercase tracking-wider bg-[#E8D0C0]/60 text-[#604028] font-medium">
              {artwork.status === 'available' ? 'Available in Gallery' : artwork.status}
            </span>
          </div>

          {/* Artwork Specifications */}
          <div className="space-y-3 text-xs text-[#271D15]/80">
            <div className="grid grid-cols-3 py-1 border-b border-[#604028]/10">
              <span className="text-[#271D15]/50 uppercase tracking-wider">Medium</span>
              <span className="col-span-2 font-medium text-[#271D15]">{artwork.medium || 'Oil on linen'}</span>
            </div>
            <div className="grid grid-cols-3 py-1 border-b border-[#604028]/10">
              <span className="text-[#271D15]/50 uppercase tracking-wider">Dimensions</span>
              <span className="col-span-2 font-medium text-[#271D15]">{artwork.dimensions || '48 x 60 inches'}</span>
            </div>
            <div className="grid grid-cols-3 py-1 border-b border-[#604028]/10">
              <span className="text-[#271D15]/50 uppercase tracking-wider">Year</span>
              <span className="col-span-2 font-medium text-[#271D15]">{artwork.year || '2025'}</span>
            </div>
            <div className="grid grid-cols-3 py-1 border-b border-[#604028]/10">
              <span className="text-[#271D15]/50 uppercase tracking-wider">Location</span>
              <span className="col-span-2 font-medium text-[#271D15]">The Art Edit Gallery, New Delhi</span>
            </div>
          </div>

          {/* Curatorial Note */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest text-[#604028] font-semibold">
              Curatorial Overview
            </h3>
            <p className="text-sm text-[#271D15]/75 leading-relaxed font-light">
              {artwork.description}
            </p>
          </div>

          {/* Acquisition Call To Action */}
          <div className="pt-2">
            <EnquireButton
              artworkTitle={artwork.title}
              artistName={artwork.artist_name}
              artworkId={artwork.id}
            />
            <p className="text-[11px] text-[#271D15]/50 text-center mt-3 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#604028]" />
              Worldwide insured fine art white-glove shipping available
            </p>
          </div>
        </div>
      </div>

      {/* Related Artworks */}
      {relatedArtworks.length > 0 && (
        <section className="mt-24 pt-16 border-t border-[#604028]/15">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl text-[#271D15]">Complementary Works</h2>
            <Link
              href="/artworks"
              className="text-xs uppercase tracking-widest text-[#604028] hover:text-[#4E331F] flex items-center gap-1 font-medium"
            >
              <span>View Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedArtworks.map((related) => (
              <Link
                key={related.id}
                href={`/artworks/${related.slug}`}
                className="group flex flex-col space-y-3"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8D0C0]/50 art-card-shadow">
                  <Image
                    src={related.image_url}
                    alt={related.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-base text-[#271D15] group-hover:text-[#604028] transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-xs text-[#271D15]/60">{related.artist_name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
