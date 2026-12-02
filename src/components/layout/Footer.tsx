'use client';

import React, { useState, useEffect } from 'react';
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
    <footer className="w-full bg-[#242321] text-[#FAF9F6]">
      {/* Newsletter Signup Banner */}
      <div className="border-b border-[#FAF9F6]/10 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left space-y-2">
            <h3 className="font-serif text-3xl md:text-4xl tracking-wide text-[#FAF9F6]">
              Stay Updated
            </h3>
            <p className="font-editorial italic text-lg text-[#F0EAE1]/80">
              Get the latest exhibitions, artworks and news from our gallery.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#FAF9F6]/10 border border-[#B88B4A]/40 px-5 py-3 text-xs text-[#FAF9F6]">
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
                  className="w-full bg-[#FAF9F6]/10 border border-[#FAF9F6]/20 px-4 py-3 text-xs text-[#FAF9F6] placeholder-[#FAF9F6]/40 outline-none focus:border-[#B88B4A]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#B88B4A] hover:bg-[#A37839] text-[#242321] px-6 py-3 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center"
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
          <Link href="/home" className="font-serif text-2xl tracking-[0.2em] block text-[#FAF9F6]">
            {settings.site_title}
          </Link>
          <p className="font-editorial italic text-sm text-[#B88B4A]">
            {settings.tagline}
          </p>
          <p className="text-xs text-[#FAF9F6]/50 leading-relaxed font-light">
            Pursuing an authentic discourse of aesthetic dialogues across the historical timeline
            of Indian contemporary art.
          </p>
          <div className="flex items-center space-x-4 pt-2 text-[#D8D0C6]">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
            Gallery
          </h4>
          <ul className="space-y-2 text-xs uppercase tracking-wider text-[#FAF9F6]/75">
            <li>
              <Link href="/artworks" className="hover:text-white transition-colors">
                Artworks
              </Link>
            </li>
            <li>
              <Link href="/artists" className="hover:text-white transition-colors">
                Artists
              </Link>
            </li>
            <li>
              <Link href="/exhibitions" className="hover:text-white transition-colors">
                Exhibitions
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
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
          <ul className="space-y-2 text-xs uppercase tracking-wider text-[#FAF9F6]/75">
            <li>
              <Link href="/catalogues" className="hover:text-white transition-colors">
                Catalogues
              </Link>
            </li>
            <li>
              <Link href="/journal" className="hover:text-white transition-colors">
                Journal &amp; Essays
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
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
          <p className="text-xs text-[#FAF9F6]/70 leading-relaxed font-light">
            {settings.address}
          </p>
          <p className="text-xs text-[#FAF9F6]/50">
            Hours: {settings.timings}
          </p>
          <p className="text-xs text-[#B88B4A]">
            <Link href="/contact" className="underline underline-offset-4 hover:text-white">
              Directions &amp; Map →
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#FAF9F6]/10 py-6 px-6 text-xs text-[#FAF9F6]/40 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto gap-4">
        <p>© 2026 THE ART EDIT / Art &amp; Soul Gallery. All rights reserved.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hover:text-[#FAF9F6] transition-colors"
        >
          Back to Top ↑
        </button>
      </div>
    </footer>
  );
}
