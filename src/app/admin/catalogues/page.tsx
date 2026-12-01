'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Upload,
  Star,
  Download,
  ExternalLink,
  FileText,
} from 'lucide-react';
import {
  fetchCatalogues,
  saveCatalogue,
  removeCatalogue,
  uploadMediaFile,
} from '@/lib/data/store';
import type { Catalogue } from '@/types/database';

export default function AdminCataloguesPage() {
  const [catalogues, setCatalogues] = useState<Catalogue[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCatalogue, setEditingCatalogue] = useState<Catalogue | null>(null);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState('2025');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('/images/catalogue-6realms-book.png');
  const [pdfUrl, setPdfUrl] = useState('/The Art Edit Revised Design 2-1.pdf');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const loadData = async () => {
    const list = await fetchCatalogues(true);
    setCatalogues(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingCatalogue(null);
    setTitle('');
    setYear('2025');
    setDescription('');
    setCoverImage('/images/catalogue-6realms-book.png');
    setPdfUrl('/The Art Edit Revised Design 2-1.pdf');
    setIsFeatured(false);
    setIsActive(true);
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Catalogue) => {
    setEditingCatalogue(cat);
    setTitle(cat.title);
    setYear(cat.year);
    setDescription(cat.description);
    setCoverImage(cat.cover_image);
    setPdfUrl(cat.pdf_url);
    setIsFeatured(!!cat.is_featured);
    setIsActive(cat.is_active);
    setIsModalOpen(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadMediaFile(file, 'catalogue', 'gallery-media');
      setCoverImage(url);
    } catch {
      alert('Cover upload failed. Please ensure you are signed in.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    try {
      const url = await uploadMediaFile(file, 'catalogue-pdf', 'gallery-docs');
      setPdfUrl(url);
    } catch {
      alert('PDF upload failed. Please ensure you are signed in.');
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      editingCatalogue?.slug ||
      `${title}-${year}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const payload: Catalogue = {
      id: editingCatalogue?.id || `cat-${Date.now()}`,
      title,
      slug,
      year,
      description,
      cover_image: coverImage,
      pdf_url: pdfUrl,
      is_featured: isFeatured,
      is_active: isActive,
    };

    await saveCatalogue(payload);
    await loadData();
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Delete catalogue "${name}"?`)) {
      await removeCatalogue(id);
      await loadData();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Digital Catalogues</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Publish archival monographs, exhibition catalogues &amp; PDF editions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/catalogues"
            target="_blank"
            className="px-4 py-2.5 text-xs border border-[#F6E9DC]/20 hover:border-[#F6E9DC] text-[#F6E9DC] flex items-center gap-1.5 transition-colors"
          >
            <span>View Catalogues Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={openCreateModal}
            className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Catalogue</span>
          </button>
        </div>
      </div>

      {/* Catalogues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalogues.map((cat) => (
          <div
            key={cat.id}
            className="bg-[#271D15] border border-[#F6E9DC]/10 p-5 flex flex-col justify-between space-y-4 art-card-shadow"
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A130E]">
                <Image src={cat.cover_image} alt={cat.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  {cat.is_featured && (
                    <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-semibold bg-[#B88B4A] text-[#1A130E] flex items-center gap-1">
                      <Star className="w-3 h-3" /> Featured
                    </span>
                  )}
                  <span
                    className={`px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-medium ${
                      cat.is_active
                        ? 'bg-emerald-700 text-white'
                        : 'bg-neutral-700 text-neutral-300'
                    }`}
                  >
                    {cat.is_active ? 'Published' : 'Hidden'}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl text-[#F6E9DC]">{cat.title}</h3>
                  <span className="text-xs text-[#D9BFA8]">{cat.year}</span>
                </div>
                <p className="text-xs text-[#F6E9DC]/70 mt-2 line-clamp-3 leading-relaxed font-light">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F6E9DC]/10 flex items-center justify-between text-xs">
              <a
                href={cat.pdf_url}
                target="_blank"
                rel="noreferrer"
                className="text-[#D9BFA8] hover:text-[#F6E9DC] flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(cat)}
                  className="px-3 py-1.5 text-[#D9BFA8] hover:text-[#F6E9DC] border border-[#D9BFA8]/30 hover:border-[#D9BFA8] flex items-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(cat.id, cat.title)}
                  className="p-1.5 text-rose-400 hover:text-rose-300 border border-rose-500/20 hover:border-rose-400"
                  aria-label="Delete catalogue"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-[#271D15] border border-[#F6E9DC]/20 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F6E9DC]/10">
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                {editingCatalogue ? `Edit: ${editingCatalogue.title}` : 'Add Catalogue'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#F6E9DC]/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Catalogue Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="6 Realms"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Year *
                  </label>
                  <input
                    type="text"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2025"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="space-y-2">
                <label className="block uppercase tracking-wider text-[#D9BFA8]">
                  Cover Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="px-3 py-2 bg-[#1A130E] border border-[#F6E9DC]/20 hover:border-[#D9BFA8] text-[#F6E9DC] cursor-pointer flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingCover ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleCoverUpload}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block uppercase tracking-wider text-[#D9BFA8]">
                  Catalogue PDF URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={pdfUrl}
                    onChange={(e) => setPdfUrl(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="px-3 py-2 bg-[#1A130E] border border-[#F6E9DC]/20 hover:border-[#D9BFA8] text-[#F6E9DC] cursor-pointer flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{uploadingPdf ? '...' : 'Upload PDF'}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={handlePdfUpload}
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-[#F6E9DC]">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#604028]"
                  />
                  <span>Mark as Featured Catalogue</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-[#F6E9DC]">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 accent-[#604028]"
                  />
                  <span>Published on Website</span>
                </label>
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
                  Save Catalogue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
