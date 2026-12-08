'use client';

import React, { useState, useEffect } from 'react';
import { Save, CheckCircle, Settings, Building, Phone, Mail } from 'lucide-react';
import { fetchSiteSettings, updateSiteSettings } from '@/lib/data/store';
import { SiteSettings } from '@/types/database';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({
    site_title: 'THE ART EDIT',
    tagline: 'Great Art - Better Stories',
    phone: '+91 98765 43210',
    email: 'hello@theartedit.com',
    address: '123 Art Avenue, New Delhi - 110001',
    timings: '10 AM - 7 PM (Tue - Sun)',
    stat_years: '10+',
    stat_artworks: '500+',
    stat_artists: '50+',
    stat_visitors: '100K+',
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await fetchSiteSettings();
      setSettings(data);
    }
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await updateSiteSettings(settings);
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="pb-6 border-b border-[#F6E9DC]/10">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Site Settings & Information</h1>
        <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
          Configure branding, physical gallery coordinates, and public achievement metrics
        </p>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>Site settings successfully updated and saved.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 bg-[#271D15] p-6 sm:p-8 border border-[#F6E9DC]/10 art-card-shadow text-xs">
        {/* Brand Information */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-[#F6E9DC] pb-2 border-b border-[#F6E9DC]/10">
            Brand Identity
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Brand Title</label>
              <input
                type="text"
                value={settings.site_title}
                onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Tagline</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>
        </div>

        {/* Contact Coordinates */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-[#F6E9DC] pb-2 border-b border-[#F6E9DC]/10">
            Gallery Location & Contact
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Email Address</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Telephone Number</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Physical Address</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Opening Hours</label>
              <input
                type="text"
                value={settings.timings}
                onChange={(e) => setSettings({ ...settings, timings: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>
        </div>

        {/* Key Metrics / About Page Stats */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-[#F6E9DC] pb-2 border-b border-[#F6E9DC]/10">
            About Page Metrics Bar
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Years Active</label>
              <input
                type="text"
                value={settings.stat_years}
                onChange={(e) => setSettings({ ...settings, stat_years: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Artworks Curated</label>
              <input
                type="text"
                value={settings.stat_artworks}
                onChange={(e) => setSettings({ ...settings, stat_artworks: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Artists Featured</label>
              <input
                type="text"
                value={settings.stat_artists}
                onChange={(e) => setSettings({ ...settings, stat_artists: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Visitors Inspired</label>
              <input
                type="text"
                value={settings.stat_visitors}
                onChange={(e) => setSettings({ ...settings, stat_visitors: e.target.value })}
                className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-6 py-2.5 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
