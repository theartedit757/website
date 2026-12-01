'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Palette,
  Users,
  Calendar,
  BookOpen,
  MessageSquare,
  Mail,
  Settings,
  LayoutDashboard,
  ExternalLink,
  LogOut,
  Database,
  Menu,
  X,
  Home,
  FileText,
} from 'lucide-react';

const sidebarLinks = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Home & Pre-Home', href: '/admin/home-content', icon: Home },
  { label: 'Artworks', href: '/admin/artworks', icon: Palette },
  { label: 'Artists', href: '/admin/artists', icon: Users },
  { label: 'Exhibitions', href: '/admin/exhibitions', icon: Calendar },
  { label: 'Catalogues', href: '/admin/catalogues', icon: FileText },
  { label: 'Journal / Blog', href: '/admin/blogs', icon: BookOpen },
  { label: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
  { label: 'Subscribers', href: '/admin/subscribers', icon: Mail },
  { label: 'Site Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [status, setStatus] = useState<{
    supabaseConfigured: boolean;
    tablesReady: boolean;
    authenticated: boolean;
  }>({ supabaseConfigured: false, tablesReady: false, authenticated: true });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/admin/login') return;
    fetch('/api/auth/session', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        setStatus({
          supabaseConfigured: !!data.supabaseConfigured,
          tablesReady: !!data.tablesReady,
          authenticated: !!data.authenticated,
        });
        if (!data.authenticated) {
          router.push('/admin/login');
        }
      })
      .catch(() => {});
  }, [pathname, router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  // Login page has isolated layout
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-[#1A130E] text-[#F6E9DC]">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#1A130E] text-[#F6E9DC]">
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#271D15] border-b border-[#F6E9DC]/10">
        <Link href="/admin" className="font-serif text-lg tracking-widest text-[#F6E9DC]">
          THE ART EDIT <span className="text-xs text-[#D9BFA8]">CMS</span>
        </Link>
        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 text-[#D9BFA8]"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`w-full md:w-64 bg-[#271D15] border-r border-[#F6E9DC]/10 flex flex-col justify-between p-6 ${
          mobileNavOpen ? 'block' : 'hidden md:flex'
        }`}
      >
        <div className="space-y-8">
          {/* Admin Header */}
          <div>
            <Link
              href="/admin"
              className="font-serif text-xl tracking-[0.2em] block text-[#F6E9DC]"
            >
              THE ART EDIT
            </Link>
            <p className="text-[11px] uppercase tracking-widest text-[#D9BFA8] mt-0.5">
              Curatorial CMS
            </p>
          </div>

          {/* Database Connection Pill */}
          <div
            className={`p-3 text-[11px] flex items-center gap-2 border ${
              status.supabaseConfigured && status.tablesReady
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                : status.supabaseConfigured
                ? 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                : 'bg-rose-950/40 border-rose-500/30 text-rose-300'
            }`}
          >
            <Database className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">
              {status.supabaseConfigured && status.tablesReady
                ? 'Supabase Live & Synced'
                : status.supabaseConfigured
                ? 'Supabase Connected (Run SQL)'
                : 'Local Fallback Store'}
            </span>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#604028] text-[#F6E9DC] font-medium'
                      : 'text-[#F6E9DC]/70 hover:text-[#F6E9DC] hover:bg-[#F6E9DC]/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-[#F6E9DC]/10 space-y-2 text-xs">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-[#D9BFA8] hover:text-[#F6E9DC] transition-colors py-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Pre-Home</span>
          </Link>
          <Link
            href="/home"
            target="_blank"
            className="flex items-center gap-2 text-[#D9BFA8] hover:text-[#F6E9DC] transition-colors py-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Home Page</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-rose-300 hover:text-rose-200 transition-colors py-1.5 w-full text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-6 sm:p-10 overflow-y-auto max-h-screen">
        {children}
      </main>
    </div>
  );
}
