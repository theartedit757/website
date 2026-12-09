'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X } from 'lucide-react';
import SearchModal from '@/components/ui/SearchModal';

const navItems = [
  { label: 'Home', href: '/home' },
  { label: 'Artists', href: '/artists' },
  { label: 'Artworks', href: '/artworks' },
  { label: 'Exhibitions', href: '/exhibitions' },
  { label: 'Catalogues', href: '/catalogues' },
  { label: 'Journal', href: '/journal' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function isActivePath(pathname: string, href: string) {
  if (href === '/home') return pathname === '/home';
  if (href === '/catalogues') return pathname.startsWith('/catalogue');
  if (href === '/journal') return pathname.startsWith('/journal') || pathname.startsWith('/blog');
  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close the menu whenever the route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Hide public header on Pre-Home entry screen and inside Admin CMS
  if (pathname === '/' || pathname === '/pre-home' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#242321]/10">
        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-10 h-20 sm:h-24 flex items-center justify-center">
          {/* Search (left) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="absolute left-5 sm:left-10 p-2 text-[#242321]/70 hover:text-[#242321] transition-colors"
            aria-label="Search collection"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* Centered logo */}
          <Link href="/home" aria-label="The Art Edit home" className="block">
            <Image
              src="/images/the-art-edit-logo.webp"
              alt="The Art Edit — Great Art, Better Stories"
              width={2000}
              height={433}
              priority
              className="w-[170px] sm:w-[230px] h-auto"
            />
          </Link>

          {/* Round menu button (right) */}
          <button
            onClick={() => setIsMenuOpen((open) => !open)}
            className="absolute right-5 sm:right-10 w-11 h-11 rounded-full bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] flex items-center justify-center transition-colors shadow-md"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menu panel */}
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full bg-[#FAF9F6] border-b border-[#242321]/10 shadow-xl animate-fadeIn">
            <nav className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 text-center">
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`font-serif text-xl sm:text-2xl transition-colors ${
                      active ? 'text-[#B88B4A]' : 'text-[#242321] hover:text-[#B88B4A]'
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
