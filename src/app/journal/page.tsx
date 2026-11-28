import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { serverGetBlogs } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function JournalPage() {
  const { data: blogs } = await serverGetBlogs(false);

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#242321]">
      {/* 1. HERO HEADER matching Page 8 */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto border-b border-[#242321]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
              Editorial Dispatches
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242321] tracking-tight">
              Journal
            </h1>
            <p className="font-editorial italic text-2xl text-[#242321]/80">
              Insights, stories and reflections from the world of art.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="font-editorial italic text-4xl text-[#B88B4A]/60">Journal</span>
          </div>
        </div>

        {/* Hero Banner: Ceramic cup with artist brushes */}
        <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
          <Image
            src="/images/journal-brush-cup.png"
            alt="Studio Artist Brushes"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* 2. ARTICLES FEED */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {blogs.map((post) => (
            <article key={post.id} className="group flex flex-col space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#B88B4A]">
                <span className="font-semibold">{post.category}</span>
                <span className="text-[#242321]/50">{post.published_at}</span>
              </div>

              <h2 className="font-serif text-2xl text-[#242321] group-hover:text-[#B88B4A] transition-colors leading-snug">
                <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="text-sm text-[#242321]/70 line-clamp-3 leading-relaxed font-light">
                {post.excerpt}
              </p>

              <div className="pt-2">
                <Link
                  href={`/journal/${post.slug}`}
                  className="text-xs uppercase tracking-widest text-[#242321] group-hover:text-[#B88B4A] inline-flex items-center gap-1 font-medium transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
