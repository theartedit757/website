'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Palette,
  Users,
  Calendar,
  BookOpen,
  MessageSquare,
  Mail,
  ArrowRight,
  Plus,
  TrendingUp,
  Database,
  ExternalLink,
  FileText,
  Home,
} from 'lucide-react';
import {
  fetchArtworks,
  fetchArtists,
  fetchExhibitions,
  fetchBlogs,
  fetchInquiries,
  fetchSubscribers,
  fetchCatalogues,
} from '@/lib/data/store';
import { Artwork, Artist, Exhibition, Blog, Inquiry, Subscriber, Catalogue } from '@/types/database';

export default function AdminDashboardPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [exhibitions, setExhibitions] = useState<Exhibition[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [catalogues, setCatalogues] = useState<Catalogue[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [art, artst, exh, blg, cat, inq, sub] = await Promise.all([
        fetchArtworks(),
        fetchArtists(),
        fetchExhibitions(),
        fetchBlogs(),
        fetchCatalogues(true),
        fetchInquiries(),
        fetchSubscribers(),
      ]);
      setArtworks(art);
      setArtists(artst);
      setExhibitions(exh);
      setBlogs(blg);
      setCatalogues(cat);
      setInquiries(inq);
      setSubscribers(sub);
      setLoading(false);
    }
    loadData();
  }, []);

  const stats = [
    { label: 'Total Artworks', value: artworks.length, href: '/admin/artworks', icon: Palette },
    { label: 'Featured Artists', value: artists.length, href: '/admin/artists', icon: Users },
    { label: 'Exhibitions', value: exhibitions.length, href: '/admin/exhibitions', icon: Calendar },
    { label: 'Catalogues', value: catalogues.length, href: '/admin/catalogues', icon: FileText },
    { label: 'Journal Articles', value: blogs.length, href: '/admin/blogs', icon: BookOpen },
    { label: 'Inquiries Received', value: inquiries.length, href: '/admin/inquiries', icon: MessageSquare },
    { label: 'Newsletter Subscribers', value: subscribers.length, href: '/admin/subscribers', icon: Mail },
  ];

  return (
    <div className="space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Curatorial Dashboard</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Manage artworks, artists, exhibitions, journal dispatches & leads
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/home-content"
            className="px-4 py-2.5 text-xs border border-[#D9BFA8]/30 hover:border-[#D9BFA8] text-[#D9BFA8] flex items-center gap-1.5 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home &amp; Pre-Home</span>
          </Link>
          <Link
            href="/admin/artworks"
            className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Artwork</span>
          </Link>
          <Link
            href="/home"
            target="_blank"
            className="px-4 py-2.5 text-xs border border-[#F6E9DC]/20 hover:border-[#F6E9DC] text-[#F6E9DC] flex items-center gap-1.5 transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Link
              key={idx}
              href={stat.href}
              className="p-6 bg-[#271D15] border border-[#F6E9DC]/10 hover:border-[#D9BFA8]/50 transition-all group space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="p-2.5 bg-[#604028]/40 text-[#D9BFA8]">
                  <Icon className="w-5 h-5" />
                </span>
                <ArrowRight className="w-4 h-4 text-[#D9BFA8] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">
                  {loading ? '—' : stat.value}
                </p>
                <p className="text-xs uppercase tracking-wider text-[#D9BFA8]/80 mt-1">
                  {stat.label}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two-Column Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="bg-[#271D15] p-6 border border-[#F6E9DC]/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#F6E9DC]/10">
            <h2 className="font-serif text-xl text-[#F6E9DC]">Recent Acquisition Inquiries</h2>
            <Link href="/admin/inquiries" className="text-xs uppercase text-[#D9BFA8] hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {inquiries.slice(0, 4).map((inq) => (
              <div
                key={inq.id}
                className="p-3 bg-[#1A130E] border border-[#F6E9DC]/5 space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F6E9DC]">{inq.full_name}</span>
                  <span className="text-[10px] text-[#D9BFA8] uppercase tracking-wider">{inq.status}</span>
                </div>
                <p className="text-xs text-[#D9BFA8] font-serif">{inq.subject}</p>
                <p className="text-xs text-[#F6E9DC]/60 line-clamp-1">{inq.message}</p>
              </div>
            ))}
            {inquiries.length === 0 && (
              <p className="text-xs text-[#F6E9DC]/50 py-4 text-center">No inquiries yet.</p>
            )}
          </div>
        </div>

        {/* Supabase Connection Setup Box */}
        <div className="bg-[#271D15] p-6 border border-[#F6E9DC]/10 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#F6E9DC]/10">
            <Database className="w-5 h-5 text-[#D9BFA8]" />
            <h2 className="font-serif text-xl text-[#F6E9DC]">Supabase Integration</h2>
          </div>

          <p className="text-xs text-[#F6E9DC]/70 leading-relaxed font-light">
            Your website and CMS are structured to read and write directly to Supabase.
            A complete schema and pre-populated seed data file <code className="text-[#D9BFA8]">supabase_schema.sql</code> is ready in the root folder.
          </p>

          <div className="bg-[#1A130E] p-4 text-xs space-y-2 border border-[#F6E9DC]/10">
            <p className="text-[#D9BFA8] font-semibold uppercase tracking-wider">Quick Connect Steps:</p>
            <ol className="list-decimal pl-4 space-y-1 text-[#F6E9DC]/80 text-[11px]">
              <li>Create a free Supabase project at supabase.com</li>
              <li>Go to SQL Editor and run the queries in <code className="text-[#D9BFA8]">supabase_schema.sql</code></li>
              <li>Copy Project URL and Anon API Key into <code className="text-[#D9BFA8]">.env.local</code></li>
              <li>Restart dev server - live database synchronization is active!</li>
            </ol>
          </div>

          <div className="pt-2">
            <Link
              href="/admin/settings"
              className="text-xs text-[#D9BFA8] underline underline-offset-4 hover:text-[#F6E9DC]"
            >
              Configure Site Settings & Information →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
