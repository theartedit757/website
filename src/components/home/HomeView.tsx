import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import ArtworkCarousel from '@/components/home/ArtworkCarousel';
import FounderSection from '@/components/home/FounderSection';
import { founderStatement } from '@/lib/data/store';
import type {
  Artwork,
  Artist,
  Exhibition,
  Catalogue,
  HomePageConfig,
  SiteSettings,
} from '@/types/database';

interface HomeViewProps {
  config: HomePageConfig;
  artworks: Artwork[];
  artists: Artist[];
  exhibitions: Exhibition[];
  catalogues: Catalogue[];
  settings: SiteSettings;
}

export default function HomeView({
  config,
  artworks,
  artists,
  exhibitions,
  catalogues,
  settings,
}: HomeViewProps) {
  const featuredList = artworks.filter((a) => a.is_featured);
  const featuredArtworks = (featuredList.length > 0 ? featuredList : artworks).slice(0, 4);

  const PANEL_EVENT_SLUG = 'art-and-ai-panel-discussion';
  const panelEvent = exhibitions.find((e) => e.slug === PANEL_EVENT_SLUG);

  const currentExhibition =
    exhibitions.find((e) => e.status === 'current' && e.slug !== PANEL_EVENT_SLUG) ||
    exhibitions.find((e) => e.slug === '6-realms') ||
    exhibitions[0];

  const featuredCatalogue =
    catalogues.find((c) => c.is_featured) || catalogues[0];

  const displayArtists = artists.slice(0, 6);

  return (
    <div className="flex flex-col w-full bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO SECTION (Matching PDF Page 2) */}
      <section className="relative w-full min-h-[70vh] sm:min-h-[78vh] bg-[#F0EAE1] overflow-hidden flex items-center border-b border-[#242321]/10">
        <Image
          src={config.hero_image || '/images/home-hero-gallery.jpg'}
          alt="THE ART EDIT Gallery Interior"
          fill
          priority
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F0EAE1]/95 via-[#F0EAE1]/75 sm:via-[#F0EAE1]/45 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16 sm:py-24">
          <div className="max-w-lg space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] font-normal text-[#242321] leading-[1.08] tracking-tight whitespace-pre-line">
              {config.hero_heading}
            </h1>

            <div className="flex items-center gap-4">
              <span className="w-10 h-[1px] bg-[#242321]/40 flex-shrink-0" />
              <p className="font-editorial italic text-2xl sm:text-[1.65rem] text-[#242321]/80">
                {config.hero_subheading}
              </p>
            </div>

            <div className="pt-2">
              <Link
                href={config.hero_cta_link || '/artworks'}
                className="inline-flex items-center gap-3 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all"
              >
                <span>{config.hero_cta_text || 'EXPLORE ARTWORKS'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MOVING IMAGES OF ARTWORKS */}
      <section className="w-full">
        <ArtworkCarousel artworks={artworks} />
      </section>

      {/* QUOTE, TAGLINE & GALLERY INTRODUCTION */}
      <section className="py-20 sm:py-24 px-6 max-w-4xl mx-auto text-center">
        <figure className="space-y-3 mb-14">
          <blockquote className="font-editorial italic text-2xl sm:text-3xl text-[#242321]/85 leading-snug">
            &ldquo;Art washes away from the soul the dust of everyday life.&rdquo;
          </blockquote>
          <figcaption className="text-[11px] uppercase tracking-[0.25em] text-[#242321]/60">
            Pablo Picasso
          </figcaption>
        </figure>

        <div className="space-y-3 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.2em] text-[#242321]">
            THE ART EDIT
          </h2>
          <span className="text-xs uppercase tracking-[0.28em] text-[#B88B4A] font-semibold block">
            {settings.tagline || 'Great Art - Better Stories'}
          </span>
        </div>

        <div className="space-y-6 text-base sm:text-lg text-[#242321]/85 font-light leading-relaxed max-w-3xl mx-auto">
          <p>
            The Art Edit is a contemporary art platform dedicated to discovering and championing
            emerging talent, while creating meaningful connections between artists and art lovers.
          </p>
          <p>
            We believe great art should be accessible to everyone who appreciates it, whether they
            are beginning their collecting journey or looking to build on an existing collection.
            Through a thoughtfully curated selection of works, we make discovering, understanding
            and acquiring art a personal, engaging and effortless experience.
          </p>
          <p>
            Because at The Art Edit, it&rsquo;s about more than the art you take home. It&rsquo;s
            about the stories, perspectives and people behind it.
          </p>
        </div>
      </section>

      {/* 2. FEATURED ARTWORKS (Matching PDF Page 2) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#242321]">
            Featured Artworks
          </h2>
          <Link
            href="/artworks"
            className="text-[11px] uppercase tracking-[0.2em] text-[#242321]/80 hover:text-[#604028] inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArtworks.map((artwork) => (
            <Link
              key={artwork.id}
              href={`/artworks/${artwork.slug}`}
              className="group block space-y-3"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
                <Image
                  src={artwork.image_url}
                  alt={artwork.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="font-serif text-base text-[#242321] group-hover:text-[#604028] transition-colors">
                  {artwork.title}
                </h3>
                <p className="text-xs text-[#242321]/60 mt-0.5">{artwork.artist_name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. UPCOMING EXHIBITION SPOTLIGHT (Matching PDF Page 2) */}
      {currentExhibition && (
        <section className="py-16 sm:py-20 px-6 bg-[#F0EAE1] border-y border-[#242321]/10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full max-w-md mx-auto lg:mx-0 overflow-hidden bg-[#242321] art-card-shadow">
                <Image
                  src={currentExhibition.banner_image || '/images/artwork-6realms-grid.png'}
                  alt={currentExhibition.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#242321]/70 font-semibold block">
                {config.exhibition_eyebrow || 'UPCOMING EXHIBITION'}
              </span>

              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#242321] leading-tight">
                {currentExhibition.title}
              </h2>

              <p className="text-sm text-[#242321]/80 leading-relaxed font-light">
                {currentExhibition.description}
              </p>

              <p className="text-xs uppercase tracking-[0.18em] text-[#242321] font-medium">
                {currentExhibition.date_start} – {currentExhibition.date_end}
              </p>

              <div className="pt-2">
                <Link
                  href="/exhibitions"
                  className="inline-flex items-center gap-3 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all"
                >
                  <span>VIEW EXHIBITION</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 hidden lg:flex items-center justify-center">
              <p className="font-editorial italic text-4xl text-[#242321]/35 -rotate-6 text-center leading-tight select-none">
                {config.exhibition_script || 'art that connects'}
              </p>
            </div>
          </div>

          {panelEvent && (
            <div className="max-w-7xl mx-auto mt-10 bg-[#FAF9F6] border border-[#242321]/15 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 art-card-shadow">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold flex items-center gap-1.5">
                  <PlayCircle className="w-3.5 h-3.5" />
                  Featured Panel Discussion &amp; Media
                </span>
                <h4 className="font-serif text-2xl text-[#242321]">{panelEvent.title}</h4>
                <p className="text-xs text-[#242321]/70 max-w-2xl font-light">
                  {panelEvent.description}
                </p>
              </div>
              <Link
                href="/exhibitions"
                className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-xs whitespace-nowrap"
              >
                Explore Event →
              </Link>
            </div>
          )}
        </section>
      )}

      {/* SOMETHING BY THE FOUNDERS */}
      <FounderSection
        quote={founderStatement.quote}
        author={founderStatement.author}
        title={founderStatement.title}
      />

      {/* 4. OUR ARTISTS (Matching PDF Page 2) */}
      <section className="py-16 sm:py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#242321]">
            Our Artists
          </h2>
          <Link
            href="/artists"
            className="text-[11px] uppercase tracking-[0.2em] text-[#242321]/80 hover:text-[#604028] inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {displayArtists.map((artist) => (
            <Link
              key={artist.id}
              href={`/artists/${artist.slug}`}
              className="group flex flex-col items-center text-center space-y-2.5"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E8D0C0] art-card-shadow grayscale group-hover:grayscale-0 transition-all duration-500">
                <Image
                  src={artist.photo_url}
                  alt={artist.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-sm text-[#242321] group-hover:text-[#604028] transition-colors">
                {artist.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. DIGITAL CATALOGUE & VISIT OUR GALLERY SPLIT (Matching PDF Page 2) */}
      <section className="pb-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Digital Catalogue Card */}
          <div className="lg:col-span-5 bg-[#F0EAE1] border border-[#242321]/10 p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center art-card-shadow">
            <div className="sm:col-span-7 space-y-4">
              <h3 className="font-serif text-3xl font-normal text-[#242321]">
                {config.digital_catalogue_title || 'Digital Catalogue'}
              </h3>
              <p className="text-xs sm:text-sm text-[#242321]/75 leading-relaxed font-light">
                {config.digital_catalogue_description}
              </p>
              <div className="pt-2">
                <Link
                  href="/catalogues"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#242321] font-medium border-b border-[#242321]/40 pb-1.5 hover:border-[#242321] transition-colors"
                >
                  <span>{config.digital_catalogue_cta || 'VIEW CATALOGUE'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="sm:col-span-5">
              <Link
                href="/catalogues"
                className="block relative aspect-[3/4] w-36 sm:w-full max-w-[165px] mx-auto overflow-hidden shadow-[0_18px_36px_-12px_rgba(36,35,33,0.4)] hover:-translate-y-1 transition-transform bg-[#FAF9F6]"
              >
                <Image
                  src={featuredCatalogue?.cover_image || '/images/catalogue-6realms-book.png'}
                  alt={featuredCatalogue?.title || '6 Realms Catalogue'}
                  fill
                  className="object-cover"
                />
              </Link>
            </div>
          </div>

          {/* Visit Our Gallery Card */}
          <div className="lg:col-span-7 relative overflow-hidden min-h-[290px] sm:min-h-[320px] flex items-end justify-end p-8 sm:p-12 bg-[#242321] text-[#FAF9F6] art-card-shadow">
            <Image
              src={config.visit_image || '/images/home-visit-gallery.jpg'}
              alt={config.visit_title || 'Visit Our Gallery'}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#242321]/85 via-[#242321]/40 to-transparent" />

            <div className="relative z-10 text-right space-y-2.5 max-w-xs">
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF9F6] leading-tight">
                {config.visit_title || 'Visit Our Gallery'}
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/85 font-light">
                {config.visit_subtitle || 'Experience art in person.'}
              </p>
              {(settings.address || settings.timings) && (
                <p className="text-xs text-[#FAF9F6]/70 font-light leading-relaxed">
                  {settings.address && <>Located at {settings.address}.</>}{' '}
                  {settings.timings && <>Open {settings.timings}.</>}
                </p>
              )}
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6] border-b border-[#FAF9F6]/50 pb-1.5 hover:border-[#FAF9F6] transition-colors"
                >
                  <span>{config.visit_cta || 'GET IN TOUCH'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
