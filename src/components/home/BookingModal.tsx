'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle, Send } from 'lucide-react';
import { submitInquiry } from '@/lib/data/store';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 12:30 PM');
  const [interests, setInterests] = useState('Private Viewing - 6 Realms Exhibition');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);
    await submitInquiry({
      full_name: name,
      email,
      subject: `Viewing Session Booking: ${date} (${timeSlot})`,
      message: `Collector Booking Request:\nPhone: ${phone}\nDate: ${date}\nTime Slot: ${timeSlot}\nFocus of Interest: ${interests}`,
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-[#FAF9F6] border border-[#242321]/20 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#242321]/60 hover:text-[#242321] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle className="w-12 h-12 text-[#B88B4A] mx-auto" />
              <h3 className="font-serif text-2xl text-[#242321]">Viewing Session Confirmed</h3>
              <p className="text-sm text-[#242321]/75 max-w-md mx-auto leading-relaxed">
                Thank you, {name}. A gallery docent will prepare for your visit on {date} at {timeSlot} and send confirmation details to {email}.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-gallery-primary bg-[#242321] text-[#FAF9F6] mt-4"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                  Curatorial Consultation
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#242321] mt-1">
                  Book a Viewing Session
                </h3>
                <p className="text-xs text-[#242321]/60 mt-1">
                  Experience our collection in private with a dedicated gallery curator.
                </p>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohini Sen"
                  className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-sm text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-xs text-[#242321] outline-none focus:border-[#B88B4A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-xs text-[#242321] outline-none focus:border-[#B88B4A] cursor-pointer"
                  >
                    <option value="11:00 AM - 12:30 PM">11:00 AM - 12:30 PM</option>
                    <option value="02:00 PM - 03:30 PM">02:00 PM - 03:30 PM</option>
                    <option value="04:30 PM - 06:00 PM">04:30 PM - 06:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#242321]/70 mb-1">
                  Exhibition / Artworks of Interest
                </label>
                <input
                  type="text"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  className="w-full bg-[#F0EAE1] border border-[#242321]/15 px-3 py-2 text-xs text-[#242321] outline-none focus:border-[#B88B4A]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-gallery-primary bg-[#242321] hover:bg-[#1A130E] text-[#FAF9F6] py-3 mt-3 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-medium"
              >
                <span>{loading ? 'Submitting Request...' : 'Confirm Viewing Appointment'}</span>
                <Send className="w-4 h-4 ml-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
