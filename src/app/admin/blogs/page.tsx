'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, X, BookOpen, Clock, Upload } from 'lucide-react';
import { fetchBlogs, saveBlog, uploadMediaFile } from '@/lib/data/store';
import { Blog } from '@/types/database';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'ART & CULTURE' | 'EXHIBITIONS' | 'ART HISTORY'>('ART & CULTURE');
  const [authorName, setAuthorName] = useState('Curatorial Team');
  const [readTime, setReadTime] = useState('5 min read');
  const [publishedAt, setPublishedAt] = useState('12 Oct 2025');
  const [coverImage, setCoverImage] = useState('/images/blog-hero-brush.png');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [uploading, setUploading] = useState(false);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'blog', 'gallery-media');
      setCoverImage(url);
    } catch {
      alert('Failed to upload image. Ensure you are logged in.');
    } finally {
      setUploading(false);
    }
  };

  const loadData = async () => {
    const list = await fetchBlogs();
    setBlogs(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingBlog(null);
    setTitle('');
    setCategory('ART & CULTURE');
    setAuthorName('Curatorial Team');
    setReadTime('5 min read');
    setPublishedAt('12 Oct 2025');
    setCoverImage('/images/blog-hero-brush.png');
    setExcerpt('');
    setContent('');
    setIsPublished(true);
    setIsModalOpen(true);
  };

  const openEditModal = (b: Blog) => {
    setEditingBlog(b);
    setTitle(b.title);
    setCategory(b.category);
    setAuthorName(b.author_name);
    setReadTime(b.read_time);
    setPublishedAt(b.published_at);
    setCoverImage(b.cover_image);
    setExcerpt(b.excerpt);
    setContent(b.content);
    setIsPublished(b.is_published);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingBlog?.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newBlog: Blog = {
      id: editingBlog?.id || crypto.randomUUID(),
      title,
      slug,
      category,
      author_name: authorName,
      read_time: readTime,
      published_at: publishedAt,
      cover_image: coverImage,
      excerpt,
      content,
      is_published: isPublished,
    };
    await saveBlog(newBlog);
    await loadData();
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Editorial & Journal</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Publish critical essays, exhibition reviews, and curatorial dispatches
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Blogs Table */}
      <div className="bg-[#271D15] border border-[#F6E9DC]/10 overflow-hidden art-card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#F6E9DC]/10 bg-[#1A130E] text-[#D9BFA8] uppercase tracking-wider">
                <th className="p-4">Article</th>
                <th className="p-4">Category</th>
                <th className="p-4">Author</th>
                <th className="p-4">Published Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6E9DC]/5">
              {blogs.map((b) => (
                <tr key={b.id} className="hover:bg-[#F6E9DC]/5 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative w-14 h-10 bg-neutral-800 overflow-hidden flex-shrink-0">
                      <Image src={b.cover_image} alt={b.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-serif text-sm text-[#F6E9DC] font-medium max-w-md truncate">
                        {b.title}
                      </p>
                      <p className="text-[10px] text-[#F6E9DC]/50 line-clamp-1">{b.excerpt}</p>
                    </div>
                  </td>
                  <td className="p-4 text-[#D9BFA8] font-semibold">{b.category}</td>
                  <td className="p-4 text-[#F6E9DC]/80">{b.author_name}</td>
                  <td className="p-4 text-[#F6E9DC]/60">{b.published_at}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-400 bg-emerald-950/40">
                      {b.is_published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => openEditModal(b)}
                      className="p-1.5 text-[#D9BFA8] hover:text-[#F6E9DC] hover:bg-[#604028] transition-colors"
                      title="Edit Article"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#271D15] border border-[#F6E9DC]/20 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F6E9DC]/10">
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                {editingBlog ? `Edit: ${editingBlog.title}` : 'Write Article'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#F6E9DC]/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8] cursor-pointer"
                  >
                    <option value="ART & CULTURE">ART & CULTURE</option>
                    <option value="EXHIBITIONS">EXHIBITIONS</option>
                    <option value="ART HISTORY">ART HISTORY</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Author Name</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Read Time</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Cover Image (Upload or URL)</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="cursor-pointer px-4 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleCoverUpload} disabled={uploading} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Excerpt / Summary</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Article Body Content</label>
                <textarea
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#F6E9DC]/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-[#F6E9DC]/20 text-[#F6E9DC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-6 py-2"
                >
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
