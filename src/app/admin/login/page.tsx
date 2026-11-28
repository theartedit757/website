'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, Key } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, mode: 'supabase' }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Network error during authentication');
      setLoading(false);
    }
  };

  const handleSessionLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'session' }),
      });
      if (res.ok) {
        router.push('/admin');
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1A130E]">
      <div className="w-full max-w-md bg-[#271D15] border border-[#F6E9DC]/15 p-8 sm:p-10 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <Link href="/" className="font-serif text-3xl tracking-[0.2em] text-[#F6E9DC] block">
            THE ART EDIT
          </Link>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8]">
            Curatorial CMS Portal
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSupabaseLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#F6E9DC]/70 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-[#D9BFA8]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="curator@theartedit.com"
                className="w-full bg-[#FAF6F0]/10 border border-[#F6E9DC]/20 pl-10 pr-4 py-2.5 text-sm text-[#F6E9DC] placeholder-[#F6E9DC]/30 outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-[#F6E9DC]/70 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-[#D9BFA8]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#FAF6F0]/10 border border-[#F6E9DC]/20 pl-10 pr-4 py-2.5 text-sm text-[#F6E9DC] placeholder-[#F6E9DC]/30 outline-none focus:border-[#D9BFA8]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-gallery-primary py-3 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-2 text-xs uppercase tracking-widest mt-4"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In with Supabase'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#F6E9DC]/10 text-center space-y-4">
          <button
            onClick={handleSessionLogin}
            disabled={loading}
            className="w-full py-2.5 px-4 text-xs uppercase tracking-wider text-[#D9BFA8] border border-[#D9BFA8]/30 hover:border-[#D9BFA8] hover:bg-[#D9BFA8]/10 transition-colors flex items-center justify-center gap-2"
          >
            <Key className="w-3.5 h-3.5" />
            <span>Curator Session Access</span>
          </button>

          <p className="text-[11px] text-[#F6E9DC]/50 leading-relaxed">
            All authentication and database operations are secured via HTTP-only server cookies and Row Level Security.
          </p>
        </div>
      </div>
    </div>
  );
}
