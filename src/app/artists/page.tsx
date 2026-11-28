import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { serverGetArtists } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function ArtistsPage() {
  const { data: artists } = await serverGetArtists();

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321] py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
          Represented Creators
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#242321]">
          Our Artists
        </h1>
        <p className="font-editorial italic text-xl sm:text-2xl text-[#242321]/70">
          Voices who bring depth to the gallery&apos;s life.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {artists.map((artist) => (
          <Link
            key={artist.id}
            href={`/artists/${artist.slug}`}
            className="group flex flex-col bg-[#FAF9F6] border border-[#242321]/10 art-card-shadow overflow-hidden"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-800 grayscale group-hover:grayscale-0 transition-all duration-700">
              <Image
                src={artist.photo_url}
                alt={artist.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute bottom-3 left-3 bg-[#FAF9F6]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-widest text-[#242321] font-medium">
                {artist.title}
              </span>
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                  {artist.name}
                </h2>
                <p className="text-xs uppercase tracking-wider text-[#B88B4A] mt-1">
                  {artist.style}
                </p>
                <p className="text-xs text-[#242321]/70 mt-3 line-clamp-3 leading-relaxed font-light">
                  {artist.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-[#242321]/10 flex items-center justify-between text-xs text-[#242321] font-medium">
                <span className="uppercase tracking-widest">View Profile</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
