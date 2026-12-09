import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { PreHomeConfig } from '@/types/database';

export default function PreHomeView({ config }: { config: PreHomeConfig }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F6] text-[#242321] flex flex-col">
      {/* Full-bleed Pre-Home Artwork Photo */}
      <Image
        src={config.background_image || '/images/pre-home-artwork.jpg'}
        alt="THE ART EDIT"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Soft porcelain ambient scrim so the logo and quote read crisply over the canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,249,246,0.72)_0%,rgba(250,249,246,0.28)_60%,rgba(36,35,33,0.12)_100%)]" />

      {/* Logo, quote and CTA stacked in the centre of the screen */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-10 sm:gap-14 px-6 py-16 text-center">
        <Image
          src="/images/the-art-edit-logo.webp"
          alt="The Art Edit — Great Art, Better Stories"
          width={2000}
          height={433}
          priority
          className="w-[260px] sm:w-[380px] md:w-[440px] h-auto"
        />

        <blockquote className="max-w-lg">
          <p className="font-editorial italic text-4xl sm:text-5xl md:text-6xl text-[#242321] leading-[1.18] font-normal tracking-tight">
            {config.quote || 'Art is a conversation without words.'}
          </p>
        </blockquote>

        {/* Centered CTA -> Routes to Home Page (/home) */}
        <Link
          href={config.cta_link || '/home'}
          className="group inline-flex items-center gap-4 rounded-full bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] pl-8 pr-2 py-2 text-xs uppercase tracking-[0.22em] font-semibold transition-all shadow-lg"
        >
          <span>{config.cta_text || 'VIEW WEBSITE'}</span>
          <span className="w-9 h-9 rounded-full border border-[#FAF9F6]/70 flex items-center justify-center transition-transform group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
