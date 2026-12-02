'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X } from 'lucide-react';
import SearchModal from '@/components/ui/SearchModal';

const navItems = [
  { label: 'Home', href: '/home' },
  { label: 'Artworks', href: '/artworks' },
  { label: 'Artists', href: '/artists' },
  { label: 'Exhibitions', href: '/exhibitions' },
  { label: 'Catalogues', href: '/catalogues' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hide public header on Pre-Home entry screen and inside Admin CMS
  if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#242321]/10 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo in crisp bordered box matching design */}
          <Link
            href="/home"
            className="group inline-flex items-center gap-2.5 border border-[#242321]/80 px-3.5 py-1.5 font-serif text-lg sm:text-xl tracking-[0.2em] text-[#242321] hover:border-[#B88B4A] hover:text-[#B88B4A] transition-colors flex-shrink-0"
          >
            <span className="inline-flex items-center gap-0.5 opacity-60">
              <span className="w-1.5 h-3.5 bg-[#D8D0C6] rounded-r-full" />
              <span className="w-1.5 h-3.5 bg-[#D8D0C6] rounded-l-full" />
            </span>
            <span>THE ART EDIT</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/home' && pathname.startsWith(item.href)) ||
                (item.href === '/catalogues' && pathname.startsWith('/catalogue')) ||
                (item.href === '/journal' && pathname.startsWith('/blog'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[11px] uppercase tracking-[0.16em] py-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#242321] font-bold'
                      : 'text-[#242321]/70 hover:text-[#B88B4A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#242321] rounded-full animate-fadeIn" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[#242321]/80 hover:text-[#B88B4A] transition-colors"
              aria-label="Search collection"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#242321]/80 hover:text-[#B88B4A] transition-colors"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F6] border-b border-[#242321]/15 px-6 py-6 space-y-4 animate-fadeIn">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === '/catalogues' && pathname.startsWith('/catalogue'));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-sm uppercase tracking-widest py-2 border-b border-[#242321]/10 ${
                      isActive ? 'text-[#B88B4A] font-semibold' : 'text-[#242321]/80'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
