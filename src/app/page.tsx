import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function PreHomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#F5F2EC] text-[#242321] px-6">
      {/* Textured Linen / Stone Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/prehome-canvas-bg.jpg"
          alt="The Art Edit Canvas"
          fill
          priority
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-[#FAF9F6]/25" />
      </div>

      {/* Subtle Top-Left Brand Mark */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-10 z-10">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#242321]/75 font-medium">
          THE ART EDIT
        </span>
      </div>

      {/* Centered Quote & Centered Button */}
      <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center space-y-10 animate-fadeIn">
        <h1 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl text-[#242321] leading-[1.18] font-normal tracking-tight">
          Art is a
          <br />
          conversation
          <br />
          without words.
        </h1>

        <Link
          href="/home"
          className="inline-flex items-center justify-center gap-3 bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium shadow-lg transition-all duration-300 hover:-translate-y-0.5"
        >
          <span>VIEW WEBSITE</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
