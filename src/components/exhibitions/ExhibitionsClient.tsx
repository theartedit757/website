'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';
import { Exhibition } from '@/types/database';
import { submitInquiry } from '@/lib/data/store';

interface ExhibitionsClientProps {
  exhibitions: Exhibition[];
}

export default function ExhibitionsClient({ exhibitions }: ExhibitionsClientProps) {
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [registerExhibition, setRegisterExhibition] = useState<Exhibition | null>(null);
  const [entryName, setEntryName] = useState('');
  const [entryEmail, setEntryEmail] = useState('');
  const [entryPhone, setEntryPhone] = useState('');
  const [entryMessage, setEntryMessage] = useState('');
  const [entrySubmitting, setEntrySubmitting] = useState(false);
  const [entrySubmitted, setEntrySubmitted] = useState(false);

  const current =
    exhibitions.find((e) => e.status === 'upcoming') ||
    exhibitions.find((e) => e.status === 'current') ||
    exhibitions[0];
  const upcoming = exhibitions.filter((e) => e.status === 'upcoming' || e.status === 'current');
  const past = exhibitions.filter((e) => e.status === 'past');

  const openRegisterModal = (exh: Exhibition) => {
    setRegisterExhibition(exh);
    setEntryName('');
    setEntryEmail('');
    setEntryPhone('');
    setEntryMessage('');
    setEntrySubmitted(false);
  };

  const handleEntrySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerExhibition || !entryName || !entryEmail) return;
    setEntrySubmitting(true);
    try {
      await submitInquiry({
        full_name: entryName,
        email: entryEmail,
        subject: `Exhibition Entry: ${registerExhibition.title}`,
        message: `${entryPhone ? `Phone: ${entryPhone}\n` : ''}${entryMessage || 'Interested in attending / submitting an entry for this exhibition.'}`,
      });
      setEntrySubmitted(true);
    } finally {
      setEntrySubmitting(false);
    }
  };

  const getAllPhotos = (exh: Exhibition): string[] => {
    const photos = [exh.banner_image, ...(exh.gallery_images || [])].filter(Boolean);
    return Array.from(new Set(photos));
  };

  const openGallery = (exh: Exhibition) => {
    setSelectedExhibition(exh);
    setLightboxIndex(null);
  };

  const selectedPhotos = selectedExhibition ? getAllPhotos(selectedExhibition) : [];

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
            <div
              onClick={() => openGallery(current)}
              className="lg:col-span-6 relative aspect-square w-full overflow-hidden bg-[#242321] art-card-shadow cursor-pointer group"
            >
              <Image
                src={current.banner_image}
                alt={current.title}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {current.gallery_images && current.gallery_images.length > 0 && (
                <span className="absolute bottom-4 right-4 bg-[#242321]/85 text-[#FAF9F6] px-3 py-1.5 text-[11px] uppercase tracking-widest flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5" />
                  <span>{getAllPhotos(current).length} Event Photos</span>
                </span>
              )}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#B88B4A] font-semibold">
                  {current.status === 'upcoming' ? 'Upcoming Event' : 'Featured Exhibition'}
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
                <p className="text-xs text-[#B88B4A] italic font-serif">{current.curator_note}</p>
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
                <button
                  type="button"
                  onClick={() => openRegisterModal(current)}
                  className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] text-xs uppercase tracking-widest inline-flex items-center"
                >
                  <span>Register / Fill Entry</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
                <button
                  type="button"
                  onClick={() => openGallery(current)}
                  className="btn-gallery-outline border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#FAF9F6] text-xs uppercase tracking-widest inline-flex items-center gap-2"
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>View Photos ({getAllPhotos(current).length})</span>
                </button>
                <Link
                  href="/catalogue"
                  className="text-xs uppercase tracking-widest text-[#B88B4A] hover:text-[#242321] transition-colors"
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
            {upcoming.map((item) => {
              const photoCount = getAllPhotos(item).length;
              return (
                <div
                  key={item.id}
                  onClick={() => openGallery(item)}
                  className="space-y-3 group cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 art-card-shadow">
                    <Image
                      src={item.banner_image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {photoCount > 1 && (
                      <span className="absolute bottom-2.5 right-2.5 bg-[#242321]/85 text-[#FAF9F6] px-2.5 py-1 text-[10px] uppercase tracking-wider flex items-center gap-1">
                        <Images className="w-3 h-3" />
                        <span>{photoCount} Photos</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold block">
                    {item.status === 'current' ? 'Ongoing' : 'Upcoming'} • {item.date_start} – {item.date_end}
                  </span>
                  <h3 className="font-serif text-xl text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#242321]/65 line-clamp-2 font-light">
                    {item.description}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openRegisterModal(item);
                      }}
                      className="text-[11px] uppercase tracking-widest font-semibold text-[#242321] hover:text-[#B88B4A] underline underline-offset-4 transition-colors"
                    >
                      Register / Fill Entry →
                    </button>
                  </div>
                </div>
              );
            })}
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
              {past.map((item) => {
                const photoCount = getAllPhotos(item).length;
                return (
                  <div
                    key={item.id}
                    onClick={() => openGallery(item)}
                    className="space-y-3 group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 art-card-shadow">
                      <Image
                        src={item.banner_image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {photoCount > 1 && (
                        <span className="absolute bottom-2 right-2 bg-[#242321]/85 text-[#FAF9F6] px-2 py-0.5 text-[10px] uppercase tracking-wider flex items-center gap-1">
                          <Images className="w-3 h-3" />
                          <span>{photoCount}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-base text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#242321]/60">
                      {item.date_start} – {item.date_end}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. EVENT PHOTO GALLERY MODAL */}
      {selectedExhibition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#FAF9F6] border border-[#242321]/20 w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#242321]/10 bg-[#F0EAE1]">
              <div>
                <h3 className="font-serif text-2xl text-[#242321]">{selectedExhibition.title}</h3>
                <p className="text-[11px] uppercase tracking-widest text-[#B88B4A]">
                  {selectedExhibition.date_start} – {selectedExhibition.date_end} • {selectedExhibition.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExhibition(null)}
                className="p-1.5 text-[#242321]/70 hover:text-[#242321]"
                aria-label="Close gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm text-[#242321]/80 font-light leading-relaxed">
                {selectedExhibition.description}
              </p>

              {selectedExhibition.video_url && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold block">
                    Exhibition / Discussion Video
                  </span>
                  <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#242321]/15">
                    <video
                      src={selectedExhibition.video_url}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              )}

              {lightboxIndex !== null ? (
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full bg-[#242321] overflow-hidden">
                    <Image
                      src={selectedPhotos[lightboxIndex]}
                      alt={`${selectedExhibition.title} photo ${lightboxIndex + 1}`}
                      fill
                      className="object-contain"
                    />
                    {selectedPhotos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex(
                              (lightboxIndex - 1 + selectedPhotos.length) % selectedPhotos.length
                            )
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/85 text-white p-2 rounded-full"
                          aria-label="Previous photo"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex((lightboxIndex + 1) % selectedPhotos.length)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/85 text-white p-2 rounded-full"
                          aria-label="Next photo"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#242321]/70">
                      Photo {lightboxIndex + 1} of {selectedPhotos.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      className="text-[#B88B4A] hover:text-[#242321] uppercase tracking-wider font-semibold"
                    >
                      Back to All Photos Grid
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {selectedPhotos.map((photo, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="relative aspect-square bg-neutral-200 overflow-hidden cursor-pointer group art-card-shadow"
                    >
                      <Image
                        src={photo}
                        alt={`${selectedExhibition.title} ${idx + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. EXHIBITION ENTRY / REGISTRATION MODAL */}
      {registerExhibition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-[#FAF9F6] border border-[#242321]/20 w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#242321]/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
                  Exhibition Entry & RSVP
                </span>
                <h3 className="font-serif text-2xl text-[#242321] mt-0.5">
                  {registerExhibition.title}
                </h3>
                <p className="text-xs text-[#242321]/60 mt-1">
                  {registerExhibition.date_start} – {registerExhibition.date_end} • {registerExhibition.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRegisterExhibition(null)}
                className="p-1 text-[#242321]/70 hover:text-[#242321]"
                aria-label="Close registration modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {entrySubmitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle className="w-12 h-12 text-[#B88B4A] mx-auto" />
                <h4 className="font-serif text-2xl text-[#242321]">Entry Submitted</h4>
                <p className="text-sm text-[#242321]/70 font-light">
                  Thank you! Your entry for <strong>{registerExhibition.title}</strong> has been recorded. Our curatorial team will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setRegisterExhibition(null)}
                  className="btn-gallery-primary bg-[#242321] text-[#FAF9F6] text-xs uppercase tracking-widest px-6 py-2.5"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEntrySubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={entryName}
                    onChange={(e) => setEntryName(e.target.value)}
                    placeholder="e.g. Maya Sharma"
                    className="w-full bg-white border border-[#242321]/20 px-3.5 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={entryEmail}
                      onChange={(e) => setEntryEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full bg-white border border-[#242321]/20 px-3.5 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={entryPhone}
                      onChange={(e) => setEntryPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full bg-white border border-[#242321]/20 px-3.5 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Entry Details / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={entryMessage}
                    onChange={(e) => setEntryMessage(e.target.value)}
                    placeholder="Share your RSVP, number of guests, or artist submission details..."
                    className="w-full bg-white border border-[#242321]/20 px-3.5 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setRegisterExhibition(null)}
                    className="px-4 py-2.5 text-xs uppercase tracking-wider text-[#242321]/70 hover:text-[#242321]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={entrySubmitting}
                    className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-6 py-2.5 text-xs uppercase tracking-widest font-semibold"
                  >
                    {entrySubmitting ? 'Submitting...' : 'Submit Entry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
