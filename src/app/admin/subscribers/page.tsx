'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Download, CheckCircle, Calendar } from 'lucide-react';
import { fetchSubscribers } from '@/lib/data/store';
import { Subscriber } from '@/types/database';

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  useEffect(() => {
    async function load() {
      const data = await fetchSubscribers();
      setSubscribers(data);
    }
    load();
  }, []);

  const exportCSV = () => {
    const header = 'Email,SubscribedAt\n';
    const rows = subscribers.map((s) => `"${s.email}","${s.subscribed_at || ''}"`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `the-art-edit-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Newsletter Subscribers</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Registered collectors receiving curatorial announcements and vernissage invitations
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Subscribers Table */}
      <div className="bg-[#271D15] border border-[#F6E9DC]/10 overflow-hidden art-card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#F6E9DC]/10 bg-[#1A130E] text-[#D9BFA8] uppercase tracking-wider">
                <th className="p-4">Email Address</th>
                <th className="p-4">Subscribed Date</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6E9DC]/5">
              {subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-[#F6E9DC]/5 transition-colors">
                  <td className="p-4 font-medium text-[#F6E9DC] flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#D9BFA8]" />
                    <span>{sub.email}</span>
                  </td>
                  <td className="p-4 text-[#F6E9DC]/60">
                    {sub.subscribed_at ? new Date(sub.subscribed_at).toLocaleDateString() : 'Active'}
                  </td>
                  <td className="p-4 text-right">
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-400 bg-emerald-950/40">
                      Subscribed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
