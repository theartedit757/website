import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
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
      {/* 1. SPLIT HERO SECTION matching Website Home Page design */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[72vh] bg-[#F0EAE1]">
        {/* Left: Typography & CTA */}
        <div className="lg:col-span-6 flex items-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24">
          <div className="max-w-lg space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#242321] leading-[1.08] tracking-tight">
              Art.
              <br />
              In Conversation
              <br />
              With Time.
            </h1>

            <div className="flex items-center gap-4 pt-1">
              <span className="w-10 h-[1px] bg-[#242321]/40" />
              <p className="font-editorial italic text-xl sm:text-2xl text-[#242321]/80">
                a space to discover
              </p>
            </div>

            <div className="pt-4">
              <Link
                href="/artworks"
                className="inline-flex items-center gap-3 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-all"
              >
                <span>EXPLORE ARTWORKS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Gallery Interior Sculpture & Painting */}
        <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full overflow-hidden bg-[#E8D0C0]">
          <Image
            src="/images/revised-hero-interior.png"
            alt="The Art Edit Gallery Interior"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* 2. MOVING IMAGES OF ARTWORKS (Interactive Carousel) */}
      <section className="w-full border-t border-[#242321]/10">
        <ArtworkCarousel artworks={artworks} />
      </section>

      {/* 3. WRITTEN CONTENT: CURATORIAL DISCOURSE */}
      <section className="py-20 sm:py-24 px-6 max-w-4xl mx-auto text-center space-y-6">
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold block">
          Aesthetic Dialogues
        </span>

        <p className="text-lg sm:text-xl text-[#242321]/85 font-light leading-relaxed max-w-2xl mx-auto">
          The gallery pursues a discourse within India and overseas of aesthetic dialogues,
          producing spectacles that vary in genre, materiality and conceptual thought across
          the historical timeline of{' '}
          <span className="font-editorial italic text-2xl text-[#B88B4A] font-normal">
            Indian Art
          </span>
          .
        </p>
      </section>

      {/* 4. EXHIBITIONS: ONGOING & 6 REALMS SPOTLIGHT */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FAF9F6] p-8 sm:p-12 border border-[#242321]/15 art-card-shadow">
            <div className="lg:col-span-6 relative aspect-square w-full overflow-hidden bg-[#242321] art-card-shadow">
              <Image
                src="/images/artwork-6realms-grid.png"
                alt="6 Realms Exhibition"
                fill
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
                  <span className="font-medium text-[#242321]">
                    {currentExhibition.date_start} – {currentExhibition.date_end}
                  </span>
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

      {/* 5. SOMETHING BY THE FOUNDERS */}
      <FounderSection
        quote={founderStatement.quote}
        author={founderStatement.author}
        title={founderStatement.title}
      />

      {/* 6. FEATURED ARTWORKS SECTION */}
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

      {/* 7. OUR ARTISTS SECTION */}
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

      {/* 8. DIGITAL CATALOGUE & VISIT GALLERY SPLIT SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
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
