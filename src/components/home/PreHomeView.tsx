import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PreHomeConfig } from '@/types/database';

export default function PreHomeView({ config }: { config: PreHomeConfig }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FAF9F6] text-[#242321] flex flex-col justify-between">
      {/* Full-bleed Pre-Home Artwork Photo (Matching PDF Page 11 top-left) */}
      <Image
        src={config.background_image || '/images/pre-home-artwork.jpg'}
        alt="THE ART EDIT"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Soft porcelain ambient scrim so the quote reads crisply over the canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,249,246,0.68)_0%,rgba(250,249,246,0.22)_60%,rgba(36,35,33,0.12)_100%)]" />

      {/* Top discreet spacer / subtle monogram */}
      <div className="relative z-10 p-8 sm:p-14 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#242321]/70 font-medium">
          THE ART EDIT
        </span>
      </div>

      {/* Centered Editorial Quote */}
      <div className="relative z-10 px-6 flex items-center justify-center my-auto">
        <blockquote className="max-w-lg text-center">
          <p className="font-editorial italic text-4xl sm:text-5xl md:text-6xl text-[#242321] leading-[1.18] font-normal tracking-tight">
            {config.quote || 'Art is a conversation without words.'}
          </p>
        </blockquote>
      </div>

      {/* Bottom-Left CTA -> Routes to Home Page (/home), NOT Artworks directly */}
      <div className="relative z-10 p-8 sm:p-14">
        <Link
          href={config.cta_link || '/home'}
          className="inline-flex items-center gap-3 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-lg"
        >
          <span>{config.cta_text || 'VIEW WEBSITE'}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
