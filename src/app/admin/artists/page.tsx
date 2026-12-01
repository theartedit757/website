'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, X, Upload } from 'lucide-react';
import { fetchArtists, saveArtist, uploadMediaFile } from '@/lib/data/store';
import { Artist } from '@/types/database';

export default function AdminArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);

  const [name, setName] = useState('');
  const [title, setTitle] = useState('Contemporary Artist');
  const [bio, setBio] = useState('');
  const [photoUrl, setPhotoUrl] = useState('/images/artist-aarushi-studio.png');
  const [education, setEducation] = useState('');
  const [style, setStyle] = useState('');
  const [quote, setQuote] = useState('');
  const [uploading, setUploading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file, 'artist', 'gallery-media');
      setPhotoUrl(url);
    } catch {
      alert('Failed to upload image. Ensure you are logged in.');
    } finally {
      setUploading(false);
    }
  };

  const loadData = async () => {
    const list = await fetchArtists();
    setArtists(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingArtist(null);
    setName('');
    setTitle('Contemporary Artist');
    setBio('');
    setPhotoUrl('/images/artist-aarushi-studio.png');
    setEducation('');
    setStyle('');
    setQuote('');
    setIsModalOpen(true);
  };

  const openEditModal = (a: Artist) => {
    setEditingArtist(a);
    setName(a.name);
    setTitle(a.title);
    setBio(a.bio);
    setPhotoUrl(a.photo_url);
    setEducation(a.education || '');
    setStyle(a.style || '');
    setQuote(a.quote || '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingArtist?.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newArtist: Artist = {
      id: editingArtist?.id || crypto.randomUUID(),
      name,
      slug,
      title,
      bio,
      photo_url: photoUrl,
      education,
      style,
      quote,
      is_featured: true,
    };
    await saveArtist(newArtist);
    await loadData();
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Represented Artists</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Manage biographies, studio imagery, and artistic statements
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Artist</span>
        </button>
      </div>

      {/* Artists Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artists.map((artist) => (
          <div
            key={artist.id}
            className="p-6 bg-[#271D15] border border-[#F6E9DC]/10 art-card-shadow flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-neutral-800 flex-shrink-0 border border-[#D9BFA8]/40">
                <Image src={artist.photo_url} alt={artist.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#F6E9DC]">{artist.name}</h3>
                <p className="text-xs text-[#D9BFA8] uppercase tracking-wider">{artist.title}</p>
              </div>
            </div>

            <p className="text-xs text-[#F6E9DC]/70 line-clamp-3 leading-relaxed font-light">
              {artist.bio}
            </p>

            {artist.quote && (
              <p className="font-editorial italic text-xs text-[#D9BFA8]/80 border-l border-[#D9BFA8] pl-3 py-1">
                &ldquo;{artist.quote}&rdquo;
              </p>
            )}

            <div className="pt-3 border-t border-[#F6E9DC]/10 flex justify-end gap-2">
              <button
                onClick={() => openEditModal(artist)}
                className="px-3 py-1.5 text-xs text-[#D9BFA8] hover:text-[#F6E9DC] border border-[#D9BFA8]/30 hover:border-[#D9BFA8] flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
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
                {editingArtist ? `Edit Artist: ${editingArtist.name}` : 'Add New Artist'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#F6E9DC]/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Title / Designation</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contemporary Artist / Sculptor"
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Education</label>
                  <input
                    type="text"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="BFA, Delhi College of Art"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Art Style</label>
                  <input
                    type="text"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    placeholder="Neo-Expressionism"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Portrait / Studio Image (Upload or URL)</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="cursor-pointer px-4 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} disabled={uploading} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Biography</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">Artist Statement / Quote</label>
                <input
                  type="text"
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Art, for me, is a way of feeling..."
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
                  Save Artist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
