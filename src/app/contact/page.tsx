'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone, CheckCircle, ArrowRight } from 'lucide-react';
import { submitInquiry, fetchSiteSettings, initialSiteSettings } from '@/lib/data/store';
import type { SiteSettings } from '@/types/database';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  useEffect(() => {
    fetchSiteSettings().then(setSettings).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setLoading(true);
    await submitInquiry({
      full_name: name,
      email,
      subject: subject || 'General Inquiry',
      message,
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER matching Page 9 */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="space-y-3 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
            Get In Touch
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
            Contact Us
          </h1>
          <p className="font-editorial italic text-2xl text-[#242321]/80">
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* 2. SPLIT FORM & CONTACT DETAILS matching Page 9 */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Gallery Address
              </span>
              <p className="font-serif text-xl text-[#242321]">
                {settings.address}
              </p>
              <p className="text-xs text-[#242321]/60 font-light">
                Gallery Hours: {settings.timings}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#242321]/10">
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                Contact Number
              </span>
              <p className="font-serif text-xl text-[#242321]">
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-[#B88B4A] transition-colors">
                  {settings.phone}
                </a>
              </p>
              <p className="text-xs text-[#242321]/60">Mobile / WhatsApp: +91 98211 14725</p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#242321]/10">
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                Email
              </span>
              <p className="font-serif text-xl text-[#242321]">
                <a href={`mailto:${settings.email}`} className="hover:text-[#B88B4A] transition-colors">
                  {settings.email}
                </a>
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#242321]/10">
              <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold block">
                Follow Us
              </span>
              <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-[#242321]">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#B88B4A]">Instagram</a>
                <span>•</span>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#B88B4A]">Facebook</a>
                <span>•</span>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#B88B4A]">LinkedIn</a>
                <span>•</span>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#B88B4A]">YouTube</a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-[#F0EAE1]/70 p-8 sm:p-10 border border-[#242321]/15 art-card-shadow">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="w-12 h-12 text-[#B88B4A] mx-auto" />
                <h4 className="font-serif text-2xl text-[#242321]">Message Dispatched</h4>
                <p className="text-sm text-[#242321]/70 max-w-sm mx-auto font-light">
                  Thank you for writing to THE ART EDIT. A curator will review your dispatch and reply shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-gallery-primary bg-[#242321] text-[#FAF9F6] text-xs mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Sharma"
                    className="w-full bg-[#FAF9F6] border border-[#242321]/20 px-4 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-[#FAF9F6] border border-[#242321]/20 px-4 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Acquisition inquiry, private tour, exhibition details..."
                    className="w-full bg-[#FAF9F6] border border-[#242321]/20 px-4 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your inquiry or requirements..."
                    className="w-full bg-[#FAF9F6] border border-[#242321]/20 px-4 py-2.5 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold"
                >
                  <span>{loading ? 'Sending...' : 'SEND MESSAGE'}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MAP SECTION matching Page 9 */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#F0EAE1] border border-[#242321]/15 art-card-shadow flex items-center justify-center">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#242321_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="relative z-10 text-center space-y-2 bg-[#FAF9F6]/95 backdrop-blur-sm p-6 border border-[#242321]/15 max-w-sm">
            <MapPin className="w-8 h-8 text-[#B88B4A] mx-auto animate-bounce" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-bold block">
              FIND US
            </span>
            <h3 className="font-serif text-xl text-[#242321]">
              Art & Soul Gallery / THE ART EDIT
            </h3>
            <p className="text-xs text-[#242321]/70 font-light">
              12, Museum Road, New Delhi – 110001
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
