import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import HomeImageCarousel from '@/components/home/HomeImageCarousel';
import FounderSection from '@/components/home/FounderSection';
import { founderStatement, initialHomePageConfig } from '@/lib/data/store';
import type {
  Artist,
  Exhibition,
  Catalogue,
  HomePageConfig,
  SiteSettings,
} from '@/types/database';

interface HomeViewProps {
  config: HomePageConfig;
  artists: Artist[];
  exhibitions: Exhibition[];
  catalogues: Catalogue[];
  settings: SiteSettings;
}

export default function HomeView({
  config,
  artists,
  exhibitions,
  catalogues,
  settings,
}: HomeViewProps) {
  const carouselImages =
    config.carousel_images && config.carousel_images.length > 0
      ? config.carousel_images
      : initialHomePageConfig.carousel_images;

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
      {/* 1. IMAGE CAROUSEL (images managed in CMS → Home & Pre-Home) */}
      <section className="w-full">
        <HomeImageCarousel images={carouselImages} />
      </section>

      {/* 2. QUOTE, TAGLINE & GALLERY INTRODUCTION */}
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

      {/* 3. OUR ARTISTS */}
      <section className="pb-16 sm:pb-20 px-6 max-w-7xl mx-auto w-full">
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
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#E8D0C0] art-card-shadow grayscale group-hover:grayscale-0 transition-all duration-500">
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

      {/* 4. CURRENT EXHIBITION SPOTLIGHT */}
      {currentExhibition && (
        <section className="py-16 sm:py-20 px-6 bg-[#F0EAE1] border-y border-[#242321]/10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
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

            <div className="lg:col-span-7 space-y-5 max-w-xl">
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

      {/* 5. SOMETHING BY THE FOUNDERS */}
      <FounderSection
        quote={founderStatement.quote}
        author={founderStatement.author}
        title={founderStatement.title}
      />

      {/* 6. CATALOGUE — full-width band */}
      <section className="w-full bg-[#F0EAE1] border-y border-[#242321]/10">
        <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-5">
            <h3 className="font-serif text-4xl sm:text-5xl font-normal text-[#242321]">
              {config.digital_catalogue_title || 'Catalogue'}
            </h3>
            <p className="text-sm sm:text-base text-[#242321]/75 leading-relaxed font-light max-w-lg">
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

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <Link
              href="/catalogues"
              className="block relative aspect-[3/4] w-48 sm:w-60 overflow-hidden shadow-[0_18px_36px_-12px_rgba(36,35,33,0.4)] hover:-translate-y-1 transition-transform bg-[#FAF9F6]"
            >
              <Image
                src={featuredCatalogue?.cover_image || '/images/catalogue-6realms-book.png'}
                alt={featuredCatalogue?.title || 'Catalogue'}
                fill
                className="object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. VISIT OUR GALLERY — full-width band */}
      <section className="relative w-full overflow-hidden min-h-[420px] sm:min-h-[520px] flex items-center justify-end bg-[#242321] text-[#FAF9F6]">
        <Image
          src={config.visit_image || '/images/home-visit-gallery.jpg'}
          alt={config.visit_title || 'Visit Our Gallery'}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#242321]/85 via-[#242321]/40 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 flex justify-end">
          <div className="text-right space-y-3 max-w-sm">
            <h3 className="font-serif text-4xl sm:text-5xl font-normal text-[#FAF9F6] leading-tight">
              {config.visit_title || 'Visit Our Gallery'}
            </h3>
            <p className="text-sm text-[#FAF9F6]/85 font-light">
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
      </section>
    </div>
  );
}
