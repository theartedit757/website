'use client';

import React, { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import BookingModal from './BookingModal';

interface FounderSectionProps {
  quote: string;
  author: string;
  title: string;
}

export default function FounderSection({ quote, author, title }: FounderSectionProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <section className="relative w-full bg-[#B88B4A] text-[#242321] py-24 px-6 overflow-hidden">
        {/* Subtle decorative background texture */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#C49754] to-[#AC803E] opacity-90" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#242321]/80 font-semibold block">
            Curatorial Philosophy
          </span>

          {/* Quote matching WhatsApp Screenshot */}
          <blockquote className="space-y-4">
            <p className="font-editorial italic text-2xl sm:text-3xl md:text-4xl text-[#242321] leading-relaxed font-normal">
              &ldquo;It is my belief that art is transformational. It alters the spectrum through which we view the world—sometimes alerting, always reflecting.
            </p>
            <p className="font-editorial italic text-xl sm:text-2xl md:text-3xl text-[#242321]/90 leading-relaxed font-normal">
              By forging a connection with our minds through our sensorial perceptions, visual and otherwise, the artist reaches deep within to impact the soul - therein completing the transaction.&rdquo;
            </p>
          </blockquote>

          {/* Founder Attribution */}
          <div className="pt-2">
            <h4 className="font-serif text-2xl sm:text-3xl text-[#242321] tracking-wide font-medium">
              {author}
            </h4>
            <p className="text-xs uppercase tracking-[0.2em] text-[#242321]/75 mt-1 font-semibold">
              {title}
            </p>
          </div>

          {/* CTA: Book a Viewing Session */}
          <div className="pt-6 border-t border-[#242321]/15 max-w-xs mx-auto">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full group flex items-center justify-between text-xs uppercase tracking-widest text-[#242321] font-semibold py-3 border-b-2 border-[#242321] hover:text-white hover:border-white transition-all"
            >
              <span>Book a Viewing Session</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
