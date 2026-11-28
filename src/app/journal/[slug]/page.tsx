import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';
import { serverGetBlogBySlug, serverGetBlogs } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await serverGetBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const { data: allBlogs } = await serverGetBlogs(false);
  const related = allBlogs.filter((b) => b.id !== blog.id).slice(0, 2);

  return (
    <div className="w-full min-h-screen py-16 px-6 max-w-4xl mx-auto bg-[#FAF9F6] text-[#242321]">
      {/* Back button */}
      <div className="mb-8">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#242321]/70 hover:text-[#B88B4A] font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 mb-10 text-center">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B4A] font-semibold">
          {blog.category}
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#242321] leading-tight max-w-3xl mx-auto">
          {blog.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-xs text-[#242321]/60 pt-2 border-y border-[#242321]/10 py-3">
          <span className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#B88B4A]" />
            {blog.author_name}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#B88B4A]" />
            {blog.published_at}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B88B4A]" />
            {blog.read_time}
          </span>
        </div>
      </header>

      {/* Cover Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden art-card-shadow mb-12 bg-[#242321]">
        <Image src={blog.cover_image} alt={blog.title} fill priority className="object-cover" />
      </div>

      {/* Body */}
      <div className="prose prose-lg max-w-none text-[#242321]/85 font-light leading-relaxed space-y-6">
        <p className="font-editorial italic text-2xl text-[#B88B4A] leading-snug border-l-2 border-[#B88B4A] pl-6 my-8">
          &ldquo;{blog.excerpt}&rdquo;
        </p>

        {blog.content.split('\n\n').map((para, idx) => (
          <p key={idx} className="text-base sm:text-lg leading-relaxed text-[#242321]/80 font-light">
            {para}
          </p>
        ))}
      </div>

      {/* Related Readings */}
      {related.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#242321]/15">
          <h3 className="font-serif text-2xl text-[#242321] mb-8">Related Readings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {related.map((post) => (
              <Link key={post.id} href={`/journal/${post.slug}`} className="group space-y-3 block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0EAE1] art-card-shadow">
                  <Image src={post.cover_image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#B88B4A] font-semibold">
                  {post.category}
                </span>
                <h4 className="font-serif text-xl text-[#242321] group-hover:text-[#B88B4A] transition-colors">
                  {post.title}
                </h4>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
