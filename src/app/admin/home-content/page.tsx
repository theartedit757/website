'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Save,
  CheckCircle,
  Upload,
  ExternalLink,
  Sparkles,
  Home,
  ArrowLeft,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import {
  fetchPreHomeConfig,
  updatePreHomeConfig,
  fetchHomePageConfig,
  updateHomePageConfig,
  uploadMediaFile,
  initialPreHomeConfig,
  initialHomePageConfig,
} from '@/lib/data/store';
import type { PreHomeConfig, HomePageConfig } from '@/types/database';

export default function AdminHomeContentPage() {
  const [preHome, setPreHome] = useState<PreHomeConfig>(initialPreHomeConfig);
  const [homePage, setHomePage] = useState<HomePageConfig>(initialHomePageConfig);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchPreHomeConfig(), fetchHomePageConfig()]).then(([pre, home]) => {
      setPreHome(pre);
      setHomePage(home);
    });
  }, []);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'pre_home' | 'carousel' | 'visit'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    try {
      const url = await uploadMediaFile(file, field, 'gallery-media');
      if (field === 'pre_home') {
        setPreHome((prev) => ({ ...prev, background_image: url }));
      } else if (field === 'carousel') {
        setHomePage((prev) => ({
          ...prev,
          carousel_images: [...(prev.carousel_images || []), url],
        }));
      } else {
        setHomePage((prev) => ({ ...prev, visit_image: url }));
      }
    } catch {
      alert('Failed to upload image. Ensure you are signed into CMS.');
    } finally {
      setUploadingField(null);
      e.target.value = '';
    }
  };

  const moveCarouselImage = (index: number, step: -1 | 1) => {
    setHomePage((prev) => {
      const list = [...(prev.carousel_images || [])];
      const target = index + step;
      if (target < 0 || target >= list.length) return prev;
      [list[index], list[target]] = [list[target], list[index]];
      return { ...prev, carousel_images: list };
    });
  };

  const removeCarouselImage = (index: number) => {
    setHomePage((prev) => ({
      ...prev,
      carousel_images: (prev.carousel_images || []).filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Promise.all([
        updatePreHomeConfig(preHome),
        updateHomePageConfig(homePage),
      ]);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert('Failed to save changes. Please verify your CMS session.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">
            Home &amp; Pre-Home Pages
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Manage the entry Pre-Home splash screen and Home page carousel &amp; section copy
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-3.5 py-2 text-xs border border-[#F6E9DC]/20 hover:border-[#F6E9DC] text-[#F6E9DC] flex items-center gap-1.5 transition-colors"
          >
            <span>Pre-Home</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/home"
            target="_blank"
            className="px-3.5 py-2 text-xs border border-[#F6E9DC]/20 hover:border-[#F6E9DC] text-[#F6E9DC] flex items-center gap-1.5 transition-colors"
          >
            <span>Home Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>Pre-Home and Home Page settings saved and live on the website.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8 text-xs">
        {/* SECTION 1: PRE-HOME PAGE */}
        <div className="bg-[#271D15] p-6 sm:p-8 border border-[#F6E9DC]/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#F6E9DC]/10 gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D9BFA8]" />
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                Pre-Home Entry Page (Route: /)
              </h2>
            </div>
            <label className="flex items-center gap-2 cursor-pointer text-[#F6E9DC]">
              <input
                type="checkbox"
                checked={preHome.enabled}
                onChange={(e) => setPreHome({ ...preHome, enabled: e.target.checked })}
                className="w-4 h-4 accent-[#604028]"
              />
              <span className="uppercase tracking-wider text-[11px]">
                Show Pre-Home at Root (/)
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-3">
              <label className="block uppercase tracking-wider text-[#D9BFA8]">
                Artwork Photo Preview
              </label>
              <div className="relative aspect-[3/4] w-full max-w-[220px] bg-[#1A130E] border border-[#F6E9DC]/15 overflow-hidden">
                <Image
                  src={preHome.background_image || '/images/pre-home-artwork.jpg'}
                  alt="Pre-Home Artwork"
                  fill
                  className="object-cover"
                />
              </div>
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-[#1A130E] border border-[#F6E9DC]/20 hover:border-[#D9BFA8] text-[#F6E9DC] cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingField === 'pre_home' ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'pre_home')}
                />
              </label>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Editorial Quote
                </label>
                <textarea
                  rows={2}
                  value={preHome.quote}
                  onChange={(e) => setPreHome({ ...preHome, quote: e.target.value })}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={preHome.cta_text}
                    onChange={(e) => setPreHome({ ...preHome, cta_text: e.target.value })}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    CTA Target Route (Arrives on Click)
                  </label>
                  <input
                    type="text"
                    value={preHome.cta_link}
                    onChange={(e) => setPreHome({ ...preHome, cta_link: e.target.value })}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Background Image URL
                </label>
                <input
                  type="text"
                  value={preHome.background_image}
                  onChange={(e) => setPreHome({ ...preHome, background_image: e.target.value })}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: HOME PAGE */}
        <div className="bg-[#271D15] p-6 sm:p-8 border border-[#F6E9DC]/10 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#F6E9DC]/10">
            <Home className="w-4 h-4 text-[#D9BFA8]" />
            <h2 className="font-serif text-2xl text-[#F6E9DC]">
              Home Page Sections (Route: /home)
            </h2>
          </div>

          {/* Carousel Images */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8]">
                  Home Carousel Images
                </label>
                <p className="text-[11px] text-[#F6E9DC]/50 mt-1">
                  Full-width slides at the top of the home page, shown in this order. Landscape
                  images (about 1920 × 1080) work best.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-[#1A130E] border border-[#F6E9DC]/20 hover:border-[#D9BFA8] text-[#F6E9DC] cursor-pointer transition-colors self-start">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingField === 'carousel' ? 'Uploading...' : 'Add Slide'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'carousel')}
                />
              </label>
            </div>

            {(homePage.carousel_images || []).length === 0 ? (
              <p className="text-[#F6E9DC]/60 italic">
                No slides yet — the default gallery images will be shown.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {(homePage.carousel_images || []).map((src, idx, list) => (
                  <div key={`${src}-${idx}`} className="space-y-2">
                    <div className="relative aspect-[16/9] w-full bg-[#1A130E] border border-[#F6E9DC]/15 overflow-hidden">
                      <Image src={src} alt={`Slide ${idx + 1}`} fill className="object-cover" />
                      <span className="absolute top-1.5 left-1.5 bg-[#1A130E]/85 text-[#F6E9DC] px-1.5 py-0.5 text-[10px]">
                        {idx + 1}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveCarouselImage(idx, -1)}
                        className="p-1.5 border border-[#F6E9DC]/20 text-[#F6E9DC] hover:border-[#D9BFA8] disabled:opacity-30"
                        aria-label="Move slide earlier"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === list.length - 1}
                        onClick={() => moveCarouselImage(idx, 1)}
                        className="p-1.5 border border-[#F6E9DC]/20 text-[#F6E9DC] hover:border-[#D9BFA8] disabled:opacity-30"
                        aria-label="Move slide later"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCarouselImage(idx)}
                        className="ml-auto p-1.5 border border-red-400/30 text-red-300 hover:border-red-300"
                        aria-label="Remove slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Exhibition Script & Split Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#F6E9DC]/10">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                Exhibition Eyebrow
              </label>
              <input
                type="text"
                value={homePage.exhibition_eyebrow}
                onChange={(e) => setHomePage({ ...homePage, exhibition_eyebrow: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                Digital Catalogue Title
              </label>
              <input
                type="text"
                value={homePage.digital_catalogue_title}
                onChange={(e) => setHomePage({ ...homePage, digital_catalogue_title: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                Digital Catalogue Copy
              </label>
              <input
                type="text"
                value={homePage.digital_catalogue_description}
                onChange={(e) =>
                  setHomePage({ ...homePage, digital_catalogue_description: e.target.value })
                }
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                Digital Catalogue CTA
              </label>
              <input
                type="text"
                value={homePage.digital_catalogue_cta}
                onChange={(e) => setHomePage({ ...homePage, digital_catalogue_cta: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-4 border-t border-[#F6E9DC]/10">
            <div className="lg:col-span-5 space-y-3">
              <label className="block uppercase tracking-wider text-[#D9BFA8]">
                Visit Our Gallery Photo
              </label>
              <div className="relative aspect-[16/9] w-full bg-[#1A130E] border border-[#F6E9DC]/15 overflow-hidden">
                <Image
                  src={homePage.visit_image || '/images/home-visit-gallery.jpg'}
                  alt="Visit Gallery"
                  fill
                  className="object-cover"
                />
              </div>
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-[#1A130E] border border-[#F6E9DC]/20 hover:border-[#D9BFA8] text-[#F6E9DC] cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingField === 'visit' ? 'Uploading...' : 'Upload Gallery Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'visit')}
                />
              </label>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Visit Card Title
                  </label>
                  <input
                    type="text"
                    value={homePage.visit_title}
                    onChange={(e) => setHomePage({ ...homePage, visit_title: e.target.value })}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Visit Subtitle
                  </label>
                  <input
                    type="text"
                    value={homePage.visit_subtitle}
                    onChange={(e) => setHomePage({ ...homePage, visit_subtitle: e.target.value })}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Visit CTA
                  </label>
                  <input
                    type="text"
                    value={homePage.visit_cta}
                    onChange={(e) => setHomePage({ ...homePage, visit_cta: e.target.value })}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Visit Image URL
                </label>
                <input
                  type="text"
                  value={homePage.visit_image}
                  onChange={(e) => setHomePage({ ...homePage, visit_image: e.target.value })}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-8 py-3 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Home & Pre-Home Content'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
