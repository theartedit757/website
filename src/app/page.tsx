import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, MapPin, Download, Sparkles } from 'lucide-react';
import ArtworkCarousel from '@/components/home/ArtworkCarousel';
import FounderSection from '@/components/home/FounderSection';
import ArtworkCard from '@/components/ui/ArtworkCard';
import {
  serverGetArtworks,
  serverGetArtists,
  serverGetExhibitions,
} from '@/lib/data/server-store';
import { founderStatement } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [{ data: artworks }, { data: artists }, { data: exhibitions }] = await Promise.all([
    serverGetArtworks(),
    serverGetArtists(),
    serverGetExhibitions(),
  ]);

  const currentExhibition = exhibitions.find((e) => e.slug === '6-realms') || exhibitions[0];
  const featuredArtworks = artworks.slice(0, 4);

  return (
    <div className="flex flex-col w-full bg-[#FAF9F6] text-[#242321]">
      {/* 1. TOPMOST: MOVING IMAGES OF ARTWORKS (Animated Artwork Carousel) */}
      <section className="w-full">
        <ArtworkCarousel />
      </section>

      {/* 2. WRITTEN CONTENT: CURATORIAL DISCOURSE (From WhatsApp Client Review) */}
      <section className="py-20 sm:py-28 px-6 max-w-4xl mx-auto text-center space-y-6">
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold block">
          Aesthetic Dialogues
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#242321] leading-tight tracking-tight">
          Art. In Conversation With Time.
        </h1>

        <p className="font-editorial italic text-2xl sm:text-3xl text-[#B88B4A]">
          — a space to discover
        </p>

        <p className="text-base sm:text-lg text-[#242321]/80 font-light leading-relaxed max-w-2xl mx-auto">
          The gallery pursues a discourse within India and overseas of aesthetic dialogues,
          producing spectacles that vary in genre, materiality and conceptual thought across
          the historical timeline of <span className="font-editorial italic text-xl text-[#B88B4A] font-normal">Indian Art</span>.
        </p>

        <div className="pt-2">
          <Link
            href="/artworks"
            className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-8 py-3 text-xs uppercase tracking-widest font-medium"
          >
            <span>Explore Artworks</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </section>

      {/* 3. EXHIBITIONS: ONGOING & 6 REALMS SPOTLIGHT */}
      <section className="py-16 px-6 bg-[#F0EAE1] border-y border-[#242321]/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-[#242321]/15 pb-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                Upcoming & Ongoing Exhibition
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242321] mt-0.5">
                Ongoing Exhibitions
              </h2>
            </div>
            <Link
              href="/exhibitions"
              className="text-xs uppercase tracking-widest text-[#242321] hover:text-[#B88B4A] flex items-center gap-1.5 font-medium transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Exhibition Feature Box matching Page 2 & 5 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FAF9F6] p-8 sm:p-12 border border-[#242321]/15 art-card-shadow">
            {/* 6 Realms 9-Tile Artwork Grid */}
            <div className="lg:col-span-6 relative aspect-square w-full overflow-hidden bg-[#242321] art-card-shadow">
              <Image
                src="/images/artwork-6realms-grid.png"
                alt="6 Realms Exhibition"
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
                  Featured Exhibition
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl text-[#242321] mt-1 leading-tight">
                  {currentExhibition.title}
                </h3>
                <p className="font-editorial italic text-xl text-[#B88B4A] mt-1">
                  art that connects
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#242321]/80 leading-relaxed font-light">
                {currentExhibition.description}
              </p>

              <div className="space-y-2 text-xs text-[#242321]/75 border-y border-[#242321]/15 py-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B88B4A]" />
                  <span className="font-medium text-[#242321]">{currentExhibition.date_start} – {currentExhibition.date_end}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B88B4A]" />
                  <span>{currentExhibition.location}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/exhibitions"
                  className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6]"
                >
                  <span>View Exhibition</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
                <Link
                  href="/catalogue"
                  className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6]"
                >
                  View Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOMETHING BY THE FOUNDERS (Exact Client Review Requirement) */}
      <FounderSection
        quote={founderStatement.quote}
        author={founderStatement.author}
        title={founderStatement.title}
      />

      {/* 5. FEATURED ARTWORKS SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10 border-b border-[#242321]/15 pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
              Curator Selection
            </span>
            <h2 className="font-serif text-3xl text-[#242321] mt-0.5">Featured Artworks</h2>
          </div>
          <Link
            href="/artworks"
            className="text-xs uppercase tracking-widest text-[#242321] hover:text-[#B88B4A] flex items-center gap-1.5 font-medium transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} aspect="square" />
          ))}
        </div>
      </section>

      {/* 6. OUR ARTISTS SECTION */}
      <section className="py-20 px-6 bg-[#F0EAE1]/60 border-t border-[#242321]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12 border-b border-[#242321]/15 pb-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                Represented Voices
              </span>
              <h2 className="font-serif text-3xl text-[#242321] mt-0.5">Our Artists</h2>
            </div>
            <Link
              href="/artists"
              className="text-xs uppercase tracking-widest text-[#242321] hover:text-[#B88B4A] flex items-center gap-1.5 font-medium transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {artists.map((artist) => (
              <Link
                key={artist.id}
                href={`/artists/${artist.slug}`}
                className="group flex flex-col items-center text-center space-y-3"
              >
                <div className="relative w-full aspect-square overflow-hidden bg-neutral-800 art-card-shadow grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image
                    src={artist.photo_url}
                    alt={artist.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-base text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                    {artist.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-[#242321]/50 mt-0.5">
                    {artist.style?.split('&')[0] || 'Artist'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DIGITAL CATALOGUE & VISIT GALLERY SPLIT SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Digital Catalogue Card */}
          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#242321]/15 p-8 flex flex-col justify-between space-y-6 art-card-shadow">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                Publications
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#242321]">
                Digital Catalogue
              </h3>
              <p className="text-xs text-[#242321]/70 leading-relaxed font-light">
                Explore our curated collection of works and exhibitions in high-resolution archival print editions.
              </p>
              <div className="relative aspect-[4/5] w-48 mx-auto overflow-hidden art-card-shadow my-4 bg-neutral-200">
                <Image
                  src="/images/catalogue-6realms-book.png"
                  alt="6 Realms Catalogue 2025"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/catalogue"
                className="btn-gallery-primary bg-[#242321] text-[#FAF9F6] w-full text-center text-xs"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>

          {/* Visit Our Gallery Card */}
          <div className="lg:col-span-7 relative overflow-hidden art-card-shadow bg-[#242321] text-[#FAF9F6] p-8 sm:p-12 flex flex-col justify-between min-h-[360px]">
            <Image
              src="/images/revised-visit-gallery.png"
              alt="Visit Our Gallery"
              fill
              className="object-cover opacity-45"
            />
            <div className="relative z-10 space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-[#D8D0C6] font-semibold">
                Visiting
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6]">
                Visit Our Gallery
              </h3>
              <p className="font-editorial italic text-xl text-[#F0EAE1]">
                Experience art in person.
              </p>
              <p className="text-xs text-[#FAF9F6]/70 max-w-md font-light leading-relaxed">
                Located at 12 Museum Road, New Delhi. Open Tuesday to Sunday from 10 AM to 7 PM.
              </p>
            </div>

            <div className="relative z-10 pt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF9F6] text-[#242321] text-xs uppercase tracking-widest font-semibold hover:bg-[#F0EAE1] transition-all"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
