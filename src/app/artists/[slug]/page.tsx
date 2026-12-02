import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Award, GraduationCap, Palette } from 'lucide-react';
import { serverGetArtistBySlug, serverGetArtworks, serverGetArtists } from '@/lib/data/server-store';
import ArtworkCard from '@/components/ui/ArtworkCard';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArtistProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const artist = await serverGetArtistBySlug(slug);

  if (!artist) {
    notFound();
  }

  const [{ data: allArtworks }, { data: allArtists }] = await Promise.all([
    serverGetArtworks(),
    serverGetArtists(),
  ]);
  const artistWorks = allArtworks.filter(
    (w) =>
      (w.artist_id && w.artist_id === artist.id) ||
      w.artist_name.toLowerCase().trim() === artist.name.toLowerCase().trim()
  );
  const relatedArtists = allArtists.filter((a) => a.id !== artist.id).slice(0, 4);

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. ARTIST HERO PROFILE matching Page 6 */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="mb-6">
          <Link
            href="/artists"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#242321]/60 hover:text-[#B88B4A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Artists</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Artist Portrait */}
          <div className="lg:col-span-5 relative aspect-[4/5] w-full overflow-hidden bg-neutral-800 grayscale art-card-shadow">
            <Image
              src={artist.photo_url}
              alt={artist.name}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Artist Bio & Selected Works */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
                Artist Profile
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#242321] leading-tight">
                {artist.name}
              </h1>
              <p className="font-editorial italic text-xl text-[#B88B4A]">
                {artist.title}
              </p>
            </div>

            <p className="text-base text-[#242321]/80 leading-relaxed font-light">
              {artist.bio}
            </p>

            {artist.quote && (
              <p className="font-editorial italic text-xl text-[#B88B4A] border-l-2 border-[#B88B4A] pl-4 py-1">
                &ldquo;{artist.quote}&rdquo;
              </p>
            )}

            {/* Selected Works by this Artist */}
            <div className="pt-4 border-t border-[#242321]/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-[#242321] font-semibold">
                  Selected Works ({artistWorks.length})
                </span>
                <Link href="/artworks" className="text-xs uppercase tracking-wider text-[#B88B4A] hover:underline">
                  View All Artworks →
                </Link>
              </div>

              {artistWorks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {artistWorks.map((work) => (
                    <Link key={work.id} href={`/artworks/${work.slug}`} className="group block space-y-1.5">
                      <div className="relative aspect-square w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
                        <Image src={work.image_url} alt={work.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="font-serif text-xs text-[#242321] truncate">{work.title}</p>
                      <p className="text-[10px] text-[#242321]/55 truncate">{work.category}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#242321]/50 italic py-4">
                  No artworks currently catalogued under {artist.name}.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. RELATED ARTISTS ROW matching Page 6 */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#242321]/15">
          <h2 className="font-serif text-3xl text-[#242321]">Related Artists</h2>
          <Link href="/artists" className="text-xs uppercase tracking-widest text-[#B88B4A] hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {relatedArtists.map((rel) => (
            <Link key={rel.id} href={`/artists/${rel.slug}`} className="group space-y-3 block">
              <div className="relative aspect-square w-full overflow-hidden bg-neutral-800 grayscale group-hover:grayscale-0 transition-all art-card-shadow">
                <Image src={rel.photo_url} alt={rel.name} fill className="object-cover" />
              </div>
              <h3 className="font-serif text-base text-[#242321] group-hover:text-[#B88B4A] transition-colors">{rel.name}</h3>
              <p className="text-[10px] uppercase tracking-wider text-[#242321]/50">{rel.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
