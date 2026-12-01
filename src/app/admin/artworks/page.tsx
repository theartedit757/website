'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, Check, X, Sparkles, Upload } from 'lucide-react';
import { fetchArtworks, saveArtwork, removeArtwork, fetchArtists, saveArtist, uploadMediaFile } from '@/lib/data/store';
import { Artwork, Artist, ArtworkCategory } from '@/types/database';

export default function AdminArtworksPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArtwork, setEditingArtwork] = useState<Artwork | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [artistId, setArtistId] = useState('');
  const [artistName, setArtistName] = useState('');
  const [isCreatingNewArtist, setIsCreatingNewArtist] = useState(false);
  const [newArtistName, setNewArtistName] = useState('');
  const [newArtistTitle, setNewArtistTitle] = useState('Contemporary Artist');
  const [newArtistBio, setNewArtistBio] = useState('');
  const [category, setCategory] = useState<ArtworkCategory>('Paintings');
  const [medium, setMedium] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [year, setYear] = useState('2025');
  const [priceText, setPriceText] = useState('On Request');
  const [imageUrl, setImageUrl] = useState('/images/artwork-silent-bloom.png');
  const [description, setDescription] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'available' | 'on_exhibition' | 'sold'>('available');
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file, 'artwork', 'gallery-media');
      setImageUrl(publicUrl);
    } catch (err) {
      alert('Failed to upload image. Ensure you are logged in.');
    } finally {
      setUploading(false);
    }
  };

  const loadData = async () => {
    const [arts, artsts] = await Promise.all([fetchArtworks(), fetchArtists()]);
    setArtworks(arts);
    setArtists(artsts);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingArtwork(null);
    setTitle('');
    setArtistId(artists[0]?.id || '');
    setArtistName(artists[0]?.name || 'Kapil Anant');
    setIsCreatingNewArtist(false);
    setNewArtistName('');
    setNewArtistTitle('Contemporary Artist');
    setNewArtistBio('');
    setCategory('Paintings');
    setMedium('');
    setDimensions('');
    setYear('2025');
    setPriceText('On Request');
    setImageUrl('/images/artwork-silent-bloom.png');
    setDescription('');
    setIsFeatured(false);
    setStatus('available');
    setIsModalOpen(true);
  };

  const openEditModal = (art: Artwork) => {
    setEditingArtwork(art);
    setTitle(art.title);
    const matched = artists.find(
      (a) => a.id === art.artist_id || a.name.toLowerCase() === art.artist_name.toLowerCase()
    );
    setArtistId(art.artist_id || matched?.id || '');
    setArtistName(art.artist_name);
    setIsCreatingNewArtist(false);
    setCategory(art.category);
    setMedium(art.medium || '');
    setDimensions(art.dimensions || '');
    setYear(art.year || '2025');
    setPriceText(art.price_text);
    setImageUrl(art.image_url);
    setDescription(art.description || '');
    setIsFeatured(art.is_featured);
    setStatus(art.status);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    let finalArtistId = artistId;
    let finalArtistName = artistName;

    // If user chose to add a brand-new artist alongside this artwork
    if (isCreatingNewArtist && newArtistName.trim()) {
      const artistSlug = newArtistName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const createdArtist = await saveArtist({
        id: crypto.randomUUID(),
        name: newArtistName.trim(),
        slug: artistSlug,
        title: newArtistTitle.trim() || 'Contemporary Artist',
        bio:
          newArtistBio.trim() ||
          `${newArtistName.trim()} is a featured contemporary artist represented by THE ART EDIT.`,
        photo_url: imageUrl,
        is_featured: true,
      });
      finalArtistId = createdArtist.id;
      finalArtistName = createdArtist.name;
    }

    const slug =
      editingArtwork?.slug ||
      title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newArt: Artwork = {
      id: editingArtwork?.id || crypto.randomUUID(),
      title,
      slug,
      artist_id: finalArtistId || undefined,
      artist_name: finalArtistName,
      category,
      medium,
      dimensions,
      year,
      price_text: priceText,
      image_url: imageUrl,
      description,
      is_featured: isFeatured,
      is_highlight: isFeatured,
      status,
    };

    await saveArtwork(newArt);
    await loadData();
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove "${name}" from the gallery?`)) {
      await removeArtwork(id);
      await loadData();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#F6E9DC]/10 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#F6E9DC]">Artworks Inventory</h1>
          <p className="text-xs uppercase tracking-widest text-[#D9BFA8] mt-1">
            Curate, edit, and categorize original pieces in the catalog
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-4 py-2.5 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Artwork</span>
        </button>
      </div>

      {/* Artworks Table */}
      <div className="bg-[#271D15] border border-[#F6E9DC]/10 overflow-hidden art-card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#F6E9DC]/10 bg-[#1A130E] text-[#D9BFA8] uppercase tracking-wider">
                <th className="p-4">Artwork</th>
                <th className="p-4">Artist</th>
                <th className="p-4">Category</th>
                <th className="p-4">Dimensions</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6E9DC]/5">
              {artworks.map((art) => (
                <tr key={art.id} className="hover:bg-[#F6E9DC]/5 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative w-12 h-12 bg-neutral-800 overflow-hidden flex-shrink-0">
                      <Image src={art.image_url} alt={art.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-serif text-sm text-[#F6E9DC] font-medium">{art.title}</p>
                      {art.is_featured && (
                        <span className="text-[10px] text-amber-400 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-[#F6E9DC]/80 font-serif">{art.artist_name}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-[#FAF6F0]/10 text-[#D9BFA8] text-[10px] uppercase tracking-wider">
                      {art.category}
                    </span>
                  </td>
                  <td className="p-4 text-[#F6E9DC]/70">{art.dimensions || '—'}</td>
                  <td className="p-4 text-[#D9BFA8] font-medium">{art.price_text}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                        art.status === 'available'
                          ? 'text-emerald-400 bg-emerald-950/40'
                          : art.status === 'on_exhibition'
                          ? 'text-amber-400 bg-amber-950/40'
                          : 'text-rose-400 bg-rose-950/40'
                      }`}
                    >
                      {art.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(art)}
                      className="p-1.5 text-[#D9BFA8] hover:text-[#F6E9DC] hover:bg-[#604028] transition-colors"
                      title="Edit Artwork"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(art.id, art.title)}
                      className="p-1.5 text-rose-400 hover:text-white hover:bg-rose-900 transition-colors"
                      title="Delete Artwork"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#271D15] border border-[#F6E9DC]/20 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F6E9DC]/10">
              <h2 className="font-serif text-2xl text-[#F6E9DC]">
                {editingArtwork ? `Edit Artwork: ${editingArtwork.title}` : 'Add New Artwork'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#F6E9DC]/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Artwork Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block uppercase tracking-wider text-[#D9BFA8]">
                      Artist *
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCreatingNewArtist(!isCreatingNewArtist)}
                      className="text-[10px] uppercase tracking-wider text-amber-300 hover:underline"
                    >
                      {isCreatingNewArtist ? 'Select Existing Artist' : '+ Add New Artist'}
                    </button>
                  </div>

                  {!isCreatingNewArtist ? (
                    <select
                      value={artistId || artistName}
                      onChange={(e) => {
                        const selected = artists.find(
                          (a) => a.id === e.target.value || a.name === e.target.value
                        );
                        if (selected) {
                          setArtistId(selected.id);
                          setArtistName(selected.name);
                        }
                      }}
                      className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8] cursor-pointer"
                    >
                      {artists.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="space-y-2 p-3 bg-[#1A130E] border border-[#D9BFA8]/30">
                      <input
                        type="text"
                        required
                        placeholder="New Artist Name *"
                        value={newArtistName}
                        onChange={(e) => setNewArtistName(e.target.value)}
                        className="w-full bg-[#271D15] border border-[#F6E9DC]/20 px-2.5 py-1.5 text-[#F6E9DC] outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Title (e.g. Contemporary Painter)"
                        value={newArtistTitle}
                        onChange={(e) => setNewArtistTitle(e.target.value)}
                        className="w-full bg-[#271D15] border border-[#F6E9DC]/20 px-2.5 py-1.5 text-[#F6E9DC] outline-none"
                      />
                      <textarea
                        rows={2}
                        placeholder="Short Artist Bio"
                        value={newArtistBio}
                        onChange={(e) => setNewArtistBio(e.target.value)}
                        className="w-full bg-[#271D15] border border-[#F6E9DC]/20 px-2.5 py-1.5 text-[#F6E9DC] outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ArtworkCategory)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8] cursor-pointer"
                  >
                    <option value="Paintings">Paintings</option>
                    <option value="Sculptures">Sculptures</option>
                    <option value="Installations">Installations</option>
                    <option value="Drawings">Drawings</option>
                    <option value="Photography">Photography</option>
                    <option value="Mixed Media">Mixed Media</option>
                    <option value="Contemporary">Contemporary</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Price / Valuation
                  </label>
                  <input
                    type="text"
                    value={priceText}
                    onChange={(e) => setPriceText(e.target.value)}
                    placeholder="On Request / $14,000"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8] cursor-pointer"
                  >
                    <option value="available">Available</option>
                    <option value="on_exhibition">On Exhibition</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Medium
                  </label>
                  <input
                    type="text"
                    value={medium}
                    onChange={(e) => setMedium(e.target.value)}
                    placeholder="Oil and gold leaf on stretched linen"
                    className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                    Dimensions & Year
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="48 x 60 inches"
                      className="w-2/3 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                    />
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="2025"
                      className="w-1/3 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Artwork Image (Upload to Supabase Storage or Enter URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="flex-1 bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                  />
                  <label className="cursor-pointer px-4 py-2 bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] flex items-center justify-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#D9BFA8] mb-1">
                  Curatorial Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#1A130E] border border-[#F6E9DC]/20 px-3 py-2 text-[#F6E9DC] outline-none focus:border-[#D9BFA8]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 accent-[#604028]"
                />
                <label htmlFor="featured" className="text-xs text-[#F6E9DC] cursor-pointer">
                  Feature this artwork on the Homepage spotlight & Highlights
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#F6E9DC]/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-[#F6E9DC]/20 text-[#F6E9DC] hover:bg-[#F6E9DC]/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-gallery-primary bg-[#604028] hover:bg-[#4E331F] text-[#F6E9DC] px-6 py-2"
                >
                  Save Artwork
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
