'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const policySections = [
  {
    title: 'Information We Collect',
    content: `We may collect personal information such as your name, email address, phone number, and browsing activity on our website or when you submit inquiries regarding artwork acquisitions or book private viewings.`,
  },
  {
    title: 'How We Use Your Information',
    content: `Your information helps us to improve your experience, share curated updates about exhibitions, coordinate fine art logistics, and provide relevant content and advisory services.`,
  },
  {
    title: 'Sharing Your Information',
    content: `We do not sell, rent, or trade your personal information. We may share it with trusted partners only to help us operate our website, fulfill shipping, and conduct gallery services.`,
  },
  {
    title: 'Cookies',
    content: `Our website uses minimal functional cookies to enhance your browsing experience and analyse site traffic patterns to improve viewing navigation.`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to access, correct, or request deletion of your personal information at any time. You can opt out of any curatorial dispatches whenever you choose.`,
  },
  {
    title: 'Contact Us',
    content: `If you have any questions about this Privacy Policy, please contact us at hello@artsoulgallery.com or visit us at 12 Museum Road, New Delhi.`,
  },
];

export default function PrivacyPolicyPage() {
  const [openSection, setOpenSection] = useState<number | null>(0);

  const toggleSection = (idx: number) => {
    setOpenSection(openSection === idx ? null : idx);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER matching Page 10 */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="space-y-3 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
            Trust & Security
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
            Privacy Policy
          </h1>
          <p className="font-editorial italic text-2xl text-[#242321]/80">
            Your privacy matters to us.
          </p>
        </div>
      </section>

      {/* 2. POLICY BODY & ACCORDION matching Page 10 */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Accordion List */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm text-[#242321]/80 font-light leading-relaxed">
              At Art & Soul Gallery / THE ART EDIT, we are committed to protecting your personal information
              and respecting your privacy. This Privacy Policy explains how we collect, use, and safeguard
              your information when you visit our website or interact with us.
            </p>

            <div className="space-y-3 divide-y divide-[#242321]/15 pt-2">
              {policySections.map((sec, idx) => {
                const isOpen = openSection === idx;
                return (
                  <div key={idx} className="pt-3 first:pt-0">
                    <button
                      onClick={() => toggleSection(idx)}
                      className="w-full flex items-center justify-between py-3 text-left group"
                    >
                      <h2 className="font-serif text-lg sm:text-xl text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                        {sec.title}
                      </h2>
                      <span className="p-1 text-[#242321]">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-4 pr-4 text-xs text-[#242321]/75 leading-relaxed font-light animate-fadeIn">
                        {sec.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image matching Page 10 */}
          <div className="lg:col-span-5 relative aspect-[3/4] w-full overflow-hidden bg-neutral-200 art-card-shadow">
            <Image
              src="/images/privacy-statue-gallery.png"
              alt="Gallery Exhibition Wall"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
