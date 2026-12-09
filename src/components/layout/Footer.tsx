'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, CheckCircle, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { addSubscriber, fetchSiteSettings, initialSiteSettings } from '@/lib/data/store';
import type { SiteSettings } from '@/types/database';

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  useEffect(() => {
    if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) return;
    fetchSiteSettings().then(setSettings).catch(() => {});
  }, [pathname]);

  // Don't render public footer on Pre-Home entry screen or in admin portal
  if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) {
    return null;
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setLoading(true);
    await addSubscriber(email);
    setLoading(false);
    setSubscribed(true);
  };

  return (
    <footer className="w-full bg-[#EFE4D2] text-[#242321] border-t border-[#B88B4A]/40">
      {/* Newsletter Signup Banner */}
      <div className="border-b border-[#B88B4A]/30 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left space-y-2">
            <h3 className="font-serif text-3xl md:text-4xl tracking-wide text-[#242321]">
              Stay Updated
            </h3>
            <p className="font-editorial italic text-lg text-[#242321]/75">
              Get the latest exhibitions, artworks and news from our gallery.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#FAF9F6]/70 border border-[#B88B4A]/50 px-5 py-3 text-xs text-[#242321]">
                <CheckCircle className="w-4 h-4 text-[#B88B4A]" />
                <span>Thank you for subscribing to our curatorial dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full md:w-96">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-[#FAF9F6] border border-[#B88B4A]/40 px-4 py-3 text-xs text-[#242321] placeholder-[#242321]/40 outline-none focus:border-[#B88B4A]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#B88B4A] hover:bg-[#A37839] text-[#FAF9F6] px-6 py-3 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link href="/home" aria-label={settings.site_title} className="block">
            <Image
              src="/images/the-art-edit-logo.webp"
              alt={`${settings.site_title} — ${settings.tagline}`}
              width={2000}
              height={433}
              className="w-[200px] h-auto"
            />
          </Link>
          <p className="text-xs text-[#242321]/65 leading-relaxed font-light">
            Pursuing an authentic discourse of aesthetic dialogues across the historical timeline
            of Indian contemporary art.
          </p>
          <div className="flex items-center space-x-4 pt-2 text-[#B88B4A]">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#242321] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#242321] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#242321] transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#242321] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
            Gallery
          </h4>
          <ul className="space-y-2 text-xs uppercase tracking-wider text-[#242321]/80">
            <li>
              <Link href="/artworks" className="hover:text-[#B88B4A] transition-colors">
                Artworks
              </Link>
            </li>
            <li>
              <Link href="/artists" className="hover:text-[#B88B4A] transition-colors">
                Artists
              </Link>
            </li>
            <li>
              <Link href="/exhibitions" className="hover:text-[#B88B4A] transition-colors">
                Exhibitions
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#B88B4A] transition-colors">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Publications & Info */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
            Publications
          </h4>
          <ul className="space-y-2 text-xs uppercase tracking-wider text-[#242321]/80">
            <li>
              <Link href="/catalogues" className="hover:text-[#B88B4A] transition-colors">
                Catalogues
              </Link>
            </li>
            <li>
              <Link href="/journal" className="hover:text-[#B88B4A] transition-colors">
                Journal &amp; Essays
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[#B88B4A] transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Location & Hours */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
            Visiting
          </h4>
          <p className="text-xs text-[#242321]/75 leading-relaxed font-light">
            {settings.address}
          </p>
          <p className="text-xs text-[#242321]/60">
            Hours: {settings.timings}
          </p>
          <p className="text-xs text-[#B88B4A]">
            <Link href="/contact" className="underline underline-offset-4 hover:text-[#B88B4A]">
              Directions &amp; Map →
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#B88B4A]/30 py-6 px-6 text-xs text-[#242321]/55 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto gap-4">
        <p>© 2026 THE ART EDIT / Art &amp; Soul Gallery. All rights reserved.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hover:text-[#B88B4A] transition-colors"
        >
          Back to Top ↑
        </button>
      </div>
    </footer>
  );
}
