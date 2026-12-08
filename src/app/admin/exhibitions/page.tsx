'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, X, Calendar, MapPin, Upload, Images, Loader2 } from 'lucide-react';
import { fetchExhibitions, saveExhibition, removeExhibition, uploadMediaFile } from '@/lib/data/store';
import { Exhibition } from '@/types/database';

export default function AdminExhibitionsPage() {
  const [exhibitions, setExhibitions] = useState<Exhibition[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExhibition, setEditingExhibition] = useState<Exhibition | null>(null);

  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<'upcoming' | 'current' | 'past'>('upcoming');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [timeInfo, setTimeInfo] = useState('10 AM - 7 PM');
  const [location, setLocation] = useState('The Gallery, New Delhi');
  const [description, setDescription] = useState('');
  const [bannerImage, setBannerImage] = useState('/images/exhibition-fragments-room.png');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [curatorNote, setCuratorNote] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [galleryUploadProgress, setGalleryUploadProgress] = useState<string | null>(null);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    try {
      const url = await uploadMediaFile(file, 'exhibition', 'gallery-media');
      setVideoUrl(url);
    } catch {
      alert('Failed to upload video. Ensure you are logged in.');
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'exhibition', 'gallery-media');
      setBannerImage(url);
    } catch {
      alert('Failed to upload image. Ensure you are logged in.');
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const uploadedUrls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      setGalleryUploadProgress(`Uploading ${i + 1} / ${files.length}...`);
      try {
        const url = await uploadMediaFile(files[i], 'exhibition', 'gallery-media');
        uploadedUrls.push(url);
      } catch {
        alert(`Failed to upload ${files[i].name}. Ensure you are logged in.`);
        break;
      }
    }

    if (uploadedUrls.length > 0) {
      setGalleryImages((prev) => [...prev, ...uploadedUrls]);
    }
    setGalleryUploadProgress(null);
    e.target.value = '';
  };

  const removeGalleryImage = (index: number) => {
    setGalleryImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const loadData = async () => {
    const list = await fetchExhibitions();
    setExhibitions(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingExhibition(null);
    setTitle('');
    setStatus('upcoming');
    setDateStart('');
    setDateEnd('');
    setTimeInfo('10 AM - 7 PM');
    setLocation('The Gallery, New Delhi');
    setDescription('');
    setBannerImage('/images/exhibition-fragments-room.png');
    setGalleryImages([]);
    setVideoUrl('');
    setCuratorNote('');
    setIsModalOpen(true);
  };

  const openEditModal = (e: Exhibition) => {
    setEditingExhibition(e);
    setTitle(e.title);
    setStatus(e.status);
    setDateStart(e.date_start);
    setDateEnd(e.date_end);
    setTimeInfo(e.time_info);
    setLocation(e.location);
    setDescription(e.description);
    setBannerImage(e.banner_image);
    setGalleryImages(e.gallery_images || []);
    setVideoUrl(e.video_url || '');
    setCuratorNote(e.curator_note || '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingExhibition?.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newExhibition: Exhibition = {
      id: editingExhibition?.id || crypto.randomUUID(),
      title,
      slug,
      status,
      date_start: dateStart,
      date_end: dateEnd,
      time_info: timeInfo,
      location,
      description,
      banner_image: bannerImage,
      gallery_images: galleryImages,
      video_url: videoUrl.trim() || undefined,
      curator_note: curatorNote,
    };
    await saveExhibition(newExhibition);
    await loadData();
    setIsModalOpen(false);
  };

  const handleDelete = async (exh: Exhibition) => {
    if (!confirm(`Delete exhibition "${exh.title}"?`)) return;
    try {
      await removeExhibition(exh.id);
      await loadData();
    } catch {
      alert('Failed to delete exhibition. Ensure you are logged in.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Exhibitions & Events</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Schedule curations, retrospectives, and seasonal vernissages
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Exhibition</span>
        </button>
      </div>

      {/* Exhibitions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exhibitions.map((exh) => (
          <div
            key={exh.id}
            className="p-6 bg-[#271D15] border border-[#F6E9DC]/10 art-card-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-800">
                <Image src={exh.banner_image} alt={exh.title} fill className="object-cover" />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-medium ${
                    exh.status === 'current'
                      ? 'bg-emerald-600 text-white'
                      : exh.status === 'upcoming'
                      ? 'bg-[#604028] text-[#F6E9DC]'
                      : 'bg-neutral-700 text-neutral-300'
                  }`}
                >
                  {exh.status}
                </span>
                {exh.gallery_images && exh.gallery_images.length > 0 && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[10px] uppercase tracking-widest bg-[#1A130E]/85 text-[#F6E9DC] flex items-center gap-1">
                    <Images className="w-3 h-3" />
                    <span>{exh.gallery_images.length} Photos</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif text-2xl text-[#F6E9DC]">{exh.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#D9BFA8] mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {exh.date_start} – {exh.date_end}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {exh.location}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#F6E9DC]/70 line-clamp-3 leading-relaxed font-light">
                {exh.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#F6E9DC]/10 flex justify-end gap-2">
              <button
                onClick={() => openEditModal(exh)}
                className="px-3 py-1.5 text-xs text-[#D9BFA8] hover:text-[#F6E9DC] border border-[#D9BFA8]/30 hover:border-[#D9BFA8] flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Exhibition</span>
              </button>
              <button
                onClick={() => handleDelete(exh)}
                className="px-3 py-1.5 text-xs text-rose-400 hover:text-rose-200 border border-rose-500/30 hover:border-rose-400 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-[#271D15] border border-[#F6E9DC]/20 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F6E9DC]/10">
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                {editingExhibition ? `Edit: ${editingExhibition.title}` : 'Add Exhibition'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#F6E9DC]/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Exhibition Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8] cursor-pointer"
                  >
                    <option value="current">Current / Live</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="past">Past / Archival</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Timings</label>
                  <input
                    type="text"
                    value={timeInfo}
                    onChange={(e) => setTimeInfo(e.target.value)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Start Date</label>
                  <input
                    type="text"
                    value={dateStart}
                    onChange={(e) => setDateStart(e.target.value)}
                    placeholder="12 Oct"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">End Date</label>
                  <input
                    type="text"
                    value={dateEnd}
                    onChange={(e) => setDateEnd(e.target.value)}
                    placeholder="30 Nov, 2025"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Banner Image (Upload or URL)</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={bannerImage}
                    onChange={(e) => setBannerImage(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="cursor-pointer px-4 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleBannerUpload} disabled={uploading} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Exhibition / Event Video (MP4/WebM Upload or URL)</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://... or upload MP4"
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="cursor-pointer px-4 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingVideo ? 'Uploading...' : 'Upload Video'}</span>
                    <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleVideoUpload} disabled={uploadingVideo} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Multi-Image Event Gallery Upload */}
              <div className="p-4 bg-[#1A130E]/60 border border-[#F6E9DC]/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="block uppercase tracking-wider text-[#D9BFA8]">
                      Event Photo Gallery ({galleryImages.length} photos)
                    </label>
                    <p className="text-[11px] text-[#F6E9DC]/50 mt-0.5">
                      Select multiple photos at once to build the exhibition gallery.
                    </p>
                  </div>
                  <label className="cursor-pointer px-3 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center gap-1.5 whitespace-nowrap">
                    {galleryUploadProgress ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{galleryUploadProgress}</span>
                      </>
                    ) : (
                      <>
                        <Images className="w-3.5 h-3.5" />
                        <span>Upload Photos</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      disabled={!!galleryUploadProgress}
                      className="hidden"
                    />
                  </label>
                </div>

                {galleryImages.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 pt-2">
                    {galleryImages.map((imgUrl, idx) => (
                      <div key={idx} className="relative aspect-square bg-neutral-800 overflow-hidden group border border-[#F6E9DC]/15">
                        <Image src={imgUrl} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(idx)}
                          className="absolute top-1 right-1 bg-black/75 text-white p-0.5 rounded-full opacity-90 hover:bg-rose-600 transition-colors"
                          aria-label="Remove photo"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  Save Exhibition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
