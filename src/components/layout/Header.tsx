'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import SearchModal from '@/components/ui/SearchModal';

const primaryNavItems = [
  { label: 'Home', href: '/home' },
  { label: 'Catalogues', href: '/catalogues' },
  { label: 'Exhibitions', href: '/exhibitions' },
  { label: 'Contact', href: '/contact' },
];

const dropdownNavItems = [
  { label: 'Artists', href: '/artists' },
  { label: 'About Us', href: '/about' },
  { label: 'Journal / Blogs', href: '/journal' },
  { label: 'Artworks', href: '/artworks' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export default function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Hide public header on Pre-Home entry screen and inside Admin CMS
  if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) {
    return null;
  }

  const isDropdownActive =
    pathname.startsWith('/blog') ||
    dropdownNavItems.some((item) => pathname === item.href || pathname.startsWith(item.href));

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#242321]/10 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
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

          {/* Desktop Navigation: Clean 4 Primary Links + Explore Dropdown */}
          <nav className="hidden md:flex items-center space-x-8">
            {primaryNavItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/home' && pathname.startsWith(item.href)) ||
                (item.href === '/catalogues' && pathname.startsWith('/catalogue'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[11px] uppercase tracking-[0.18em] py-1 transition-colors whitespace-nowrap ${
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

            {/* Explore Dropdown for Artists, About, Blogs, Artworks, Privacy */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] py-1 transition-colors ${
                  isDropdownActive
                    ? 'text-[#242321] font-bold'
                    : 'text-[#242321]/70 hover:text-[#B88B4A]'
                }`}
              >
                <span>Explore</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-full pt-2 w-48 z-50 animate-fadeIn">
                  <div className="bg-[#FAF9F6] border border-[#242321]/15 shadow-xl py-2">
                    {dropdownNavItems.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setIsDropdownOpen(false)}
                        className={`block px-4 py-2.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                          pathname.startsWith(sub.href) ||
                          (sub.href === '/journal' && pathname.startsWith('/blog'))
                            ? 'bg-[#F0EAE1] text-[#242321] font-semibold'
                            : 'text-[#242321]/75 hover:bg-[#F0EAE1]/60 hover:text-[#B88B4A]'
                        }`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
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

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#242321]/80 hover:text-[#B88B4A] transition-colors"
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
          <div className="md:hidden bg-[#FAF9F6] border-b border-[#242321]/15 px-6 py-6 space-y-4 animate-fadeIn">
            <nav className="flex flex-col space-y-3">
              {[...primaryNavItems, ...dropdownNavItems].map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === '/catalogues' && pathname.startsWith('/catalogue')) ||
                  (item.href === '/journal' && pathname.startsWith('/blog'));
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
