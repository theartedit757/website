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

  // Hide public header on Pre-Home entry screen and inside admin portal
  if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#242321]/10 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand Logo matching PDF geometric mark + typography */}
          <Link
            href="/home"
            className="group flex items-center gap-3 font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#242321] hover:text-[#B88B4A] transition-colors"
          >
            <svg
              viewBox="0 0 32 24"
              className="w-7 h-5 text-[#242321]/75 group-hover:text-[#B88B4A] transition-colors flex-shrink-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2 2h12v20H2V2zm26 10c0 5.523-4.477 10-10 10V2c5.523 0 10 4.477 10 10z" opacity="0.35" />
            </svg>
            <span>THE ART EDIT</span>
          </Link>

          {/* Desktop Navigation matching revised deck */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(item.href)) ||
                (item.href === '/catalogues' && pathname.startsWith('/catalogue')) ||
                (item.href === '/journal' && pathname.startsWith('/blog'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[11px] uppercase tracking-[0.18em] py-1 transition-colors ${
                    isActive
                      ? 'text-[#242321] font-bold'
                      : 'text-[#242321]/75 hover:text-[#B88B4A]'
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
          <div className="flex items-center space-x-4">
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
                const isActive = pathname === item.href;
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
            <div className="pt-2">
              <Link
                href="/catalogue"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs uppercase tracking-wider text-[#242321] underline underline-offset-4"
              >
                Digital Catalogue
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
