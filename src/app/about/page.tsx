import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const pillars = [
    'Art with Purpose',
    'Building Connections',
    'Supporting Artists',
    'Inspiring Communities',
  ];

  return (
    <div className="w-full flex flex-col bg-[#FAF9F6] text-[#242321]">
      {/* 1. OUR STORY HEADER matching Page 3 */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              About Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#242321] tracking-tight">
              Our Story
            </h1>
            <p className="font-editorial italic text-2xl text-[#242321]/80">
              A space where art, culture and conversations come together.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-editorial italic text-4xl text-[#B88B4A]/60">Art for tomorrow</span>
          </div>
        </div>

        {/* Story Grid with Gallery Hall Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
            <Image
              src="/images/about-story-large.png"
              alt="The Art Edit Gallery Hall"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-base sm:text-lg text-[#242321]/85 font-light leading-relaxed">
              Founded with a deep belief in the transformative power of art, our gallery is a
              celebration of creativity, expression and timeless beauty.
            </p>
            <p className="text-sm text-[#242321]/75 font-light leading-relaxed">
              We bring together exceptional artists and artworks, creating meaningful experiences for
              collectors, connoisseurs and art lovers alike. Our journey is driven by a passion for
              art and a commitment to nurturing contemporary voices.
            </p>
            <div className="pt-2">
              <Link
                href="/exhibitions"
                className="btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] text-xs"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Pillars Bar matching Page 3 */}
        <div className="mt-16 py-6 border-y border-[#242321]/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {pillars.map((pillar) => (
            <div key={pillar} className="p-3 bg-[#F0EAE1]/50 border border-[#242321]/10">
              <p className="font-serif text-sm text-[#242321] font-medium tracking-wide">
                {pillar}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. OUR VISION SECTION */}
      <section className="py-20 px-6 bg-[#F0EAE1] border-y border-[#242321]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
              Guiding Principle
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#242321]">Our Vision</h2>
            <p className="text-base text-[#242321]/80 font-light leading-relaxed">
              To foster a vibrant art ecosystem that inspires, connects and celebrates creativity.
            </p>
            <p className="text-xs text-[#242321]/70 font-light leading-relaxed">
              Through collaborative curation, international dialogues, and inclusive public programs,
              we dismantle barriers between visionary artists and passionate observers.
            </p>
            <div className="pt-2">
              <Link
                href="/artworks"
                className="text-xs uppercase tracking-widest text-[#242321] hover:text-[#B88B4A] inline-flex items-center gap-1 font-semibold transition-colors"
              >
                <span>Our Approach</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/9] w-full overflow-hidden bg-neutral-200 art-card-shadow">
            <Image
              src="/images/journal-brush-cup.png"
              alt="Artist studio craft"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. OUR TEAM SECTION matching Page 3 */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#242321]/15 gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
              The Curators
            </span>
            <h2 className="font-serif text-3xl text-[#242321] mt-0.5">Our Team</h2>
            <p className="text-xs text-[#242321]/60 font-light mt-1">
              A passionate team dedicated to the world of fine art.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-xs uppercase tracking-widest text-[#242321] hover:text-[#B88B4A] flex items-center gap-1 font-medium transition-colors"
          >
            <span>Meet the Team</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: 'Dr. Tarana Khubchandani', role: 'Director, Art & Soul', img: '/images/artist-aparajita-kohli.png' },
            { name: 'Rohan Kapoor', role: 'Head Curator', img: '/images/artist-madan-pawar.png' },
            { name: 'Tanishka Mehta', role: 'Gallery & Creative Director', img: '/images/artist-suparna-mondal.png' },
          ].map((member, idx) => (
            <div key={idx} className="bg-[#FAF9F6] border border-[#242321]/10 p-6 art-card-shadow flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 grayscale">
                <Image src={member.img} alt={member.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#242321] font-medium">{member.name}</h3>
                <p className="text-[11px] uppercase tracking-wider text-[#B88B4A] mt-0.5">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner matching Page 3: Explore Our Exhibitions */}
        <div className="mt-16 text-center pt-8 border-t border-[#242321]/15">
          <Link
            href="/exhibitions"
            className="text-xs uppercase tracking-[0.2em] text-[#242321] hover:text-[#B88B4A] underline underline-offset-8 inline-flex items-center gap-2 font-medium"
          >
            <span>Explore Our Exhibitions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
