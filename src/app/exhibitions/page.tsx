import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import { serverGetExhibitions } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function ExhibitionsPage() {
  const { data: exhibitions } = await serverGetExhibitions();

  const current = exhibitions.find((e) => e.status === 'current') || exhibitions[0];
  const upcoming = exhibitions.filter((e) => e.status === 'upcoming' || e.status === 'current');
  const past = exhibitions.filter((e) => e.status === 'past');

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              Curatorial Calendar
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
              Exhibitions & Events
            </h1>
            <p className="font-editorial italic text-2xl text-[#242321]/80">
              Discover our curated exhibitions, and upcoming events.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-editorial italic text-4xl text-[#B88B4A]/60">stories in colour</span>
          </div>
        </div>

        {/* Featured Exhibition Feature Box */}
        {current && (
          <div className="border border-[#242321]/15 bg-[#F0EAE1] p-8 lg:p-12 art-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative aspect-square w-full overflow-hidden bg-[#242321] art-card-shadow">
              <Image
                src={current.banner_image}
                alt={current.title}
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
                  Featured Exhibition
                </span>
                <span className="font-serif text-2xl text-[#242321]">
                  {current.date_end.match(/\d{4}/)?.[0] || '2025'}
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl text-[#242321] leading-tight">
                {current.title}
              </h2>

              <p className="text-sm sm:text-base text-[#242321]/80 leading-relaxed font-light">
                {current.description}
              </p>

              {current.curator_note && (
                <p className="text-xs text-[#B88B4A] italic font-serif">
                  {current.curator_note}
                </p>
              )}

              <div className="space-y-2 text-xs text-[#242321]/75 border-y border-[#242321]/15 py-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B88B4A]" />
                  <span className="font-medium text-[#242321]">
                    {current.date_start} – {current.date_end}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B88B4A]" />
                  <span>{current.time_info}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B88B4A]" />
                  <span>{current.location}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] text-xs uppercase tracking-widest"
                >
                  <span>Register Viewing</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
                <Link
                  href="/catalogue"
                  className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-xs uppercase tracking-widest"
                >
                  View Catalogue →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 2. UPCOMING & ONGOING EVENTS */}
      {upcoming.length > 0 && (
        <section className="py-20 px-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#242321]/15">
            <h2 className="font-serif text-3xl text-[#242321]">Ongoing & Upcoming Events</h2>
            <span className="text-xs uppercase tracking-widest text-[#B88B4A]">Season Preview</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcoming.map((item) => (
              <div key={item.id} className="space-y-3 group">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 art-card-shadow">
                  <Image
                    src={item.banner_image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                  {item.status === 'current' ? 'Ongoing' : 'Upcoming'} • {item.date_start} – {item.date_end}
                </span>
                <h3 className="font-serif text-xl text-[#242321]">{item.title}</h3>
                <p className="text-xs text-[#242321]/65 line-clamp-2 font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. PAST EXHIBITIONS ARCHIVE */}
      {past.length > 0 && (
        <section className="py-20 px-6 bg-[#F0EAE1]/50 border-t border-[#242321]/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#242321]/15">
              <h2 className="font-serif text-3xl text-[#242321]">Past Exhibitions</h2>
              <span className="text-xs uppercase tracking-widest text-[#B88B4A]">Archival Chronicle</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {past.map((item) => (
                <div key={item.id} className="space-y-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 art-card-shadow">
                    <Image src={item.banner_image} alt={item.title} fill className="object-cover" />
                  </div>
                  <h3 className="font-serif text-base text-[#242321]">{item.title}</h3>
                  <p className="text-xs text-[#242321]/60">
                    {item.date_start} – {item.date_end}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
