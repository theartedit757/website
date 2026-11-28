'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Clock, CheckCircle2, MessageSquare } from 'lucide-react';
import { fetchInquiries } from '@/lib/data/store';
import { Inquiry } from '@/types/database';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    async function load() {
      const data = await fetchInquiries();
      setInquiries(data);
    }
    load();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-[#F6E9DC]/10">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Inquiries & Acquisition Leads</h1>
        <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
          Review collector requests, private exhibition tours, and general messages
        </p>
      </div>

      {/* Inquiries List */}
      <div className="space-y-4">
        {inquiries.map((inq) => (
          <div
            key={inq.id}
            className="p-6 bg-[#271D15] border border-[#F6E9DC]/10 art-card-shadow space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F6E9DC]/10 pb-3">
              <div>
                <h3 className="font-serif text-lg text-[#F6E9DC]">{inq.full_name}</h3>
                <a
                  href={`mailto:${inq.email}`}
                  className="text-xs text-[#D9BFA8] hover:underline flex items-center gap-1.5 mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{inq.email}</span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider bg-[#604028]/40 border border-[#D9BFA8]/20 text-[#D9BFA8]">
                  {inq.status}
                </span>
                <span className="text-[11px] text-[#F6E9DC]/40 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {inq.created_at ? new Date(inq.created_at).toLocaleDateString() : 'Recent'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#D9BFA8] font-semibold">
                Subject: {inq.subject}
              </p>
              <p className="text-sm text-[#F6E9DC]/80 font-light mt-2 leading-relaxed bg-[#1A130E] p-4 border border-[#F6E9DC]/5">
                {inq.message}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <a
                href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(inq.subject)} - THE ART EDIT`}
                className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] text-xs px-4 py-2"
              >
                Reply via Email
              </a>
            </div>
          </div>
        ))}

        {inquiries.length === 0 && (
          <div className="text-center py-16 bg-[#271D15] border border-[#F6E9DC]/10 text-[#F6E9DC]/50">
            <MessageSquare className="w-10 h-10 mx-auto text-[#D9BFA8]/40 mb-2" />
            <p className="font-serif text-lg">No inquiries recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
