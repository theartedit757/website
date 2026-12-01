'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, X, FileText, Upload, ExternalLink, Loader2 } from 'lucide-react';
import { fetchCatalogues, saveCatalogue, removeCatalogue, uploadMediaFile } from '@/lib/data/store';
import { Catalogue } from '@/types/database';

export default function AdminCataloguesPage() {
  const [catalogues, setCatalogues] = useState<Catalogue[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCatalogue, setEditingCatalogue] = useState<Catalogue | null>(null);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [description, setDescription] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [coverImage, setCoverImage] = useState('/images/catalogue-6realms-book.png');
  const [isActive, setIsActive] = useState(true);

  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);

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
    setYear(new Date().getFullYear().toString());
    setDescription('');
    setPdfUrl('');
    setCoverImage('/images/catalogue-6realms-book.png');
    setIsActive(true);
    setIsModalOpen(true);
  };

  const openEditModal = (c: Catalogue) => {
    setEditingCatalogue(c);
    setTitle(c.title);
    setYear(c.year || '2025');
    setDescription(c.description);
    setPdfUrl(c.pdf_url);
    setCoverImage(c.cover_image);
    setIsActive(c.is_active);
    setIsModalOpen(true);
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    try {
      const publicUrl = await uploadMediaFile(file, 'catalogue', 'gallery-docs');
      setPdfUrl(publicUrl);
    } catch {
      alert('Failed to upload PDF. Ensure you are logged in and Supabase Storage is configured.');
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const publicUrl = await uploadMediaFile(file, 'catalogue', 'gallery-media');
      setCoverImage(publicUrl);
    } catch {
      alert('Failed to upload cover image. Ensure you are logged in.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfUrl.trim()) {
      alert('Please upload a PDF or provide a PDF URL.');
      return;
    }
    setSaving(true);
    try {
      const payload: Catalogue = {
        id: editingCatalogue?.id || crypto.randomUUID(),
        title,
        year,
        description,
        pdf_url: pdfUrl.trim(),
        cover_image: coverImage.trim() || '/images/catalogue-6realms-book.png',
        is_active: isActive,
      };
      await saveCatalogue(payload);
      await loadData();
      setIsModalOpen(false);
    } catch {
      alert('Failed to save catalogue.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this catalogue?')) return;
    try {
      await removeCatalogue(id);
      await loadData();
    } catch {
      alert('Failed to delete catalogue.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Digital Catalogues</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Upload exhibition monographs, PDF catalogues, and archival publications
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Catalogue</span>
        </button>
      </div>

      {/* Catalogues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalogues.map((cat) => (
          <div
            key={cat.id}
            className="p-5 bg-[#271D15] border border-[#F6E9DC]/10 art-card-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-800">
                <Image
                  src={cat.cover_image || '/images/catalogue-6realms-book.png'}
                  alt={cat.title}
                  fill
                  className="object-cover"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-medium ${
                    cat.is_active ? 'bg-emerald-600 text-white' : 'bg-neutral-700 text-neutral-300'
                  }`}
                >
                  {cat.is_active ? 'Active' : 'Hidden'}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[10px] uppercase tracking-widest bg-[#1A130E]/80 text-[#F6E9DC]">
                  {cat.year}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#F6E9DC]">{cat.title}</h3>
                <p className="text-xs text-[#F6E9DC]/70 mt-2 line-clamp-3 font-light">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F6E9DC]/10 flex items-center justify-between gap-2">
              <a
                href={cat.pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#D9BFA8] hover:text-[#F6E9DC] flex items-center gap-1.5 truncate"
              >
                <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                <span>View PDF</span>
                <ExternalLink className="w-3 h-3 flex-shrink-0" />
              </a>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => openEditModal(cat)}
                  className="text-xs text-[#D9BFA8] hover:text-[#F6E9DC] flex items-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#271D15] border border-[#F6E9DC]/20 w-full max-w-xl p-6 sm:p-8 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-[#F6E9DC]/10 pb-4">
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                {editingCatalogue ? 'Edit Catalogue' : 'Add New Catalogue'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#D9BFA8] hover:text-[#F6E9DC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Catalogue Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. 6 Realms Catalogue 2025"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-sm text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Year *
                  </label>
                  <input
                    type="text"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2025"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-sm text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Curatorial overview, exhibited works, and publication notes..."
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-sm text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              {/* PDF Upload + URL */}
              <div className="space-y-2 p-4 bg-[#1A130E]/60 border border-[#F6E9DC]/10">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] uppercase tracking-wider text-[#D9BFA8]">
                    Catalogue PDF *
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-3 py-1.5 transition-colors">
                    {uploadingPdf ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Uploading PDF...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload PDF</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handlePdfUpload}
                      disabled={uploadingPdf}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  required
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  placeholder="https://... or /filename.pdf"
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-xs text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              {/* Cover Image Upload + URL */}
              <div className="space-y-2 p-4 bg-[#1A130E]/60 border border-[#F6E9DC]/10">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] uppercase tracking-wider text-[#D9BFA8]">
                    Cover Image
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-3 py-1.5 transition-colors">
                    {uploadingCover ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Cover</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      disabled={uploadingCover}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="/images/catalogue-6realms-book.png"
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-xs text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#F6E9DC] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="accent-[#604028]"
                />
                <span>Publish on public Catalogues page</span>
              </label>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#F6E9DC]/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs uppercase tracking-wider text-[#D9BFA8] hover:text-[#F6E9DC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingPdf || uploadingCover}
                  className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-6 py-2.5 text-xs uppercase tracking-wider"
                >
                  {saving ? 'Saving...' : 'Save Catalogue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
