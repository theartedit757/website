'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Send } from 'lucide-react';
import { submitInquiry } from '@/lib/data/store';

interface EnquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  artworkTitle?: string;
  artistName?: string;
  artworkId?: string;
}

export default function EnquireModal({
  isOpen,
  onClose,
  artworkTitle,
  artistName,
  artworkId,
}: EnquireModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(
    artworkTitle ? `Acquisition Inquiry: ${artworkTitle}` : 'General Artwork Inquiry'
  );
  const [message, setMessage] = useState(
    artworkTitle
      ? `I am interested in acquiring "${artworkTitle}" by ${artistName || 'the artist'}. Please provide price details, provenance, and acquisition options.`
      : ''
  );
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setLoading(true);
    await submitInquiry({
      full_name: fullName,
      email,
      subject,
      message,
      artwork_id: artworkId,
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-[#FAF6F0] border border-[#604028]/20 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#271D15]/60 hover:text-[#604028] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle className="w-12 h-12 text-[#604028] mx-auto" />
              <h3 className="font-serif text-2xl text-[#271D15]">Inquiry Received</h3>
              <p className="text-sm text-[#271D15]/70 max-w-md mx-auto">
                Thank you for your interest. A curatorial associate from THE ART EDIT will review your
                request and connect with you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-gallery-primary mt-4"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#604028]">The Art Edit Curation</span>
                <h3 className="font-serif text-2xl text-[#271D15] mt-1">
                  {artworkTitle ? `Inquire: ${artworkTitle}` : 'Art Advisory & Acquisition'}
                </h3>
                {artistName && (
                  <p className="text-sm text-[#271D15]/60 italic font-serif">by {artistName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#271D15]/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-[#F6E9DC] border border-[#604028]/20 px-3 py-2 text-sm text-[#271D15] outline-none focus:border-[#604028]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#271D15]/70 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#F6E9DC] border border-[#604028]/20 px-3 py-2 text-sm text-[#271D15] outline-none focus:border-[#604028]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#271D15]/70 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#F6E9DC] border border-[#604028]/20 px-3 py-2 text-sm text-[#271D15] outline-none focus:border-[#604028]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#271D15]/70 mb-1">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#F6E9DC] border border-[#604028]/20 px-3 py-2 text-sm text-[#271D15] outline-none focus:border-[#604028]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-gallery-primary mt-2"
              >
                {loading ? 'Submitting...' : 'Submit Inquiry'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
