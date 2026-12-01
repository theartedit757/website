import { getServerSupabase } from '@/lib/supabase/server';
import { getAdminSupabase } from '@/lib/supabase/admin';
import {
  initialArtworks,
  initialArtists,
  initialExhibitions,
  initialBlogs,
  initialCatalogue,
  initialCatalogues,
  initialSiteSettings,
  initialPreHomeConfig,
  initialHomePageConfig,
} from './store';
import type {
  Artwork,
  Artist,
  Exhibition,
  Blog,
  Catalogue,
  Inquiry,
  Subscriber,
  SiteSettings,
  PreHomeConfig,
  HomePageConfig,
} from '@/types/database';

// Server-side fallback state (used only if Supabase SQL schema hasn't been executed yet)
let fallbackArtworks: Artwork[] = [...initialArtworks];
let fallbackArtists: Artist[] = [...initialArtists];
let fallbackExhibitions: Exhibition[] = [...initialExhibitions];
let fallbackBlogs: Blog[] = [...initialBlogs];
let fallbackCatalogues: Catalogue[] = [...initialCatalogues];
let fallbackInquiries: Inquiry[] = [
  {
    id: '1',
    full_name: 'Siddharth Roy',
    email: 'siddharth@example.com',
    subject: 'Acquisition: Untitled 01 by Rohan Kapoor',
    message:
      'Interested in acquiring this work from the 6 Realms exhibition. Please share dimensions, provenance, and viewing availability.',
    status: 'new',
    created_at: new Date().toISOString(),
  },
];
let fallbackSubscribers: Subscriber[] = [
  { id: '1', email: 'collector@fineart.org', subscribed_at: new Date().toISOString() },
  { id: '2', email: 'patron@delhicollects.in', subscribed_at: new Date().toISOString() },
];
let fallbackSettings: SiteSettings = { ...initialSiteSettings };
let fallbackPreHome: PreHomeConfig = { ...initialPreHomeConfig };
let fallbackHomePage: HomePageConfig = { ...initialHomePageConfig };

export async function dbCheckTablesReady(): Promise<boolean> {
  const supabase = await getServerSupabase();
  if (!supabase) return false;
  const { error } = await supabase.from('artworks').select('id').limit(1);
  return !error;
}

// =============================================================================
// ARTWORKS
// =============================================================================
export async function serverGetArtworks(): Promise<{ data: Artwork[]; source: 'supabase' | 'fallback' }> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return { data: data as Artwork[], source: 'supabase' };
    }
  }
  return { data: fallbackArtworks, source: 'fallback' };
}

export async function serverGetArtworkBySlug(slug: string): Promise<Artwork | null> {
  const { data } = await serverGetArtworks();
  return data.find((a) => a.slug === slug) || null;
}

export async function serverUpsertArtwork(artwork: Artwork): Promise<Artwork> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin.from('artworks').upsert(artwork).select().single();
    if (!error && data) return data as Artwork;
  }
  const idx = fallbackArtworks.findIndex((a) => a.id === artwork.id);
  if (idx >= 0) fallbackArtworks[idx] = artwork;
  else fallbackArtworks.unshift(artwork);
  return artwork;
}

export async function serverDeleteArtwork(id: string): Promise<void> {
  const admin = getAdminSupabase();
  if (admin) {
    await admin.from('artworks').delete().eq('id', id);
  }
  fallbackArtworks = fallbackArtworks.filter((a) => a.id !== id);
}

// =============================================================================
// ARTISTS
// =============================================================================
export async function serverGetArtists(): Promise<{ data: Artist[]; source: 'supabase' | 'fallback' }> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase.from('artists').select('*').order('name');
    if (!error && data && data.length > 0) {
      return { data: data as Artist[], source: 'supabase' };
    }
  }
  return { data: fallbackArtists, source: 'fallback' };
}

export async function serverGetArtistBySlug(slug: string): Promise<Artist | null> {
  const { data } = await serverGetArtists();
  return data.find((a) => a.slug === slug) || null;
}

export async function serverUpsertArtist(artist: Artist): Promise<Artist> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin.from('artists').upsert(artist).select().single();
    if (!error && data) return data as Artist;
  }
  const idx = fallbackArtists.findIndex((a) => a.id === artist.id);
  if (idx >= 0) fallbackArtists[idx] = artist;
  else fallbackArtists.push(artist);
  return artist;
}

export async function serverDeleteArtist(id: string): Promise<void> {
  const admin = getAdminSupabase();
  if (admin) {
    await admin.from('artists').delete().eq('id', id);
  }
  fallbackArtists = fallbackArtists.filter((a) => a.id !== id);
}

// =============================================================================
// EXHIBITIONS
// =============================================================================
export async function serverGetExhibitions(): Promise<{ data: Exhibition[]; source: 'supabase' | 'fallback' }> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('exhibitions')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return { data: data as Exhibition[], source: 'supabase' };
    }
  }
  return { data: fallbackExhibitions, source: 'fallback' };
}

export async function serverUpsertExhibition(exhibition: Exhibition): Promise<Exhibition> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin.from('exhibitions').upsert(exhibition).select().single();
    if (!error && data) return data as Exhibition;
  }
  const idx = fallbackExhibitions.findIndex((e) => e.id === exhibition.id);
  if (idx >= 0) fallbackExhibitions[idx] = exhibition;
  else fallbackExhibitions.unshift(exhibition);
  return exhibition;
}

// =============================================================================
// BLOGS / JOURNAL
// =============================================================================
export async function serverGetBlogs(includeDrafts = false): Promise<{ data: Blog[]; source: 'supabase' | 'fallback' }> {
  const client = includeDrafts ? getAdminSupabase() : await getServerSupabase();
  if (client) {
    let query = client.from('blogs').select('*').order('created_at', { ascending: false });
    if (!includeDrafts) {
      query = query.eq('is_published', true);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      return { data: data as Blog[], source: 'supabase' };
    }
  }
  return { data: fallbackBlogs, source: 'fallback' };
}

export async function serverGetBlogBySlug(slug: string): Promise<Blog | null> {
  const { data } = await serverGetBlogs(false);
  return data.find((b) => b.slug === slug) || null;
}

export async function serverUpsertBlog(blog: Blog): Promise<Blog> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin.from('blogs').upsert(blog).select().single();
    if (!error && data) return data as Blog;
  }
  const idx = fallbackBlogs.findIndex((b) => b.id === blog.id);
  if (idx >= 0) fallbackBlogs[idx] = blog;
  else fallbackBlogs.unshift(blog);
  return blog;
}

// =============================================================================
// INQUIRIES (Public INSERT via Anon RLS, Admin SELECT/PATCH via Service Role)
// =============================================================================
export async function serverCreateInquiry(
  inquiry: Omit<Inquiry, 'id' | 'status' | 'created_at'>
): Promise<Inquiry> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        full_name: inquiry.full_name,
        email: inquiry.email,
        subject: inquiry.subject,
        message: inquiry.message,
        artwork_id: inquiry.artwork_id || null,
      })
      .select()
      .single();
    if (!error && data) return data as Inquiry;
  }
  const newItem: Inquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString(),
  };
  fallbackInquiries.unshift(newItem);
  return newItem;
}

export async function serverGetInquiries(): Promise<Inquiry[]> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as Inquiry[];
  }
  return fallbackInquiries;
}

export async function serverUpdateInquiryStatus(
  id: string,
  status: 'new' | 'contacted' | 'resolved'
): Promise<void> {
  const admin = getAdminSupabase();
  if (admin) {
    await admin.from('inquiries').update({ status }).eq('id', id);
  }
  fallbackInquiries = fallbackInquiries.map((i) => (i.id === id ? { ...i, status } : i));
}

// =============================================================================
// SUBSCRIBERS (Public INSERT via Anon RLS, Admin SELECT via Service Role)
// =============================================================================
export async function serverAddSubscriber(email: string): Promise<boolean> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { error } = await supabase.from('subscribers').insert({ email });
    if (!error) return true;
  }
  if (!fallbackSubscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
    fallbackSubscribers.unshift({
      id: `sub-${Date.now()}`,
      email,
      subscribed_at: new Date().toISOString(),
    });
  }
  return true;
}

export async function serverGetSubscribers(): Promise<Subscriber[]> {
  const admin = getAdminSupabase();
  if (admin) {
    const { data, error } = await admin
      .from('subscribers')
      .select('*')
      .order('subscribed_at', { ascending: false });
    if (!error && data) return data as Subscriber[];
  }
  return fallbackSubscribers;
}

// =============================================================================
// SITE SETTINGS
// =============================================================================
export async function serverGetSiteSettings(): Promise<SiteSettings> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'general')
      .single();
    if (!error && data?.value) return data.value as SiteSettings;
  }
  return fallbackSettings;
}

export async function serverUpdateSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  const admin = getAdminSupabase();
  if (admin) {
    const { error } = await admin
      .from('site_settings')
      .upsert({ key: 'general', value: settings }, { onConflict: 'key' });
    if (!error) return settings;
  }
  fallbackSettings = { ...settings };
  return fallbackSettings;
}

// =============================================================================
// CATALOGUES
// =============================================================================
export async function serverGetCatalogues(
  includeInactive = false
): Promise<{ data: Catalogue[]; source: 'supabase' | 'fallback' }> {
  const client = includeInactive ? getAdminSupabase() : await getServerSupabase();
  if (client) {
    let query = client.from('catalogues').select('*').order('year', { ascending: false });
    if (!includeInactive) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      return { data: data as Catalogue[], source: 'supabase' };
    }
  }
  const items = includeInactive
    ? fallbackCatalogues
    : fallbackCatalogues.filter((c) => c.is_active);
  return { data: items, source: 'fallback' };
}

export async function serverUpsertCatalogue(catalogue: Catalogue): Promise<Catalogue> {
  const admin = getAdminSupabase();
  if (admin) {
    if (catalogue.is_featured) {
      await admin.from('catalogues').update({ is_featured: false }).neq('id', catalogue.id);
    }
    const { data, error } = await admin.from('catalogues').upsert(catalogue).select().single();
    if (!error && data) return data as Catalogue;
    // Fallback if optional columns (slug, is_featured) are not in older Supabase schema
    const { slug: _slug, is_featured: _feat, ...baseCatalogue } = catalogue;
    const retry = await admin.from('catalogues').upsert(baseCatalogue).select().single();
    if (!retry.error && retry.data) {
      return { ...(retry.data as Catalogue), slug: catalogue.slug, is_featured: catalogue.is_featured };
    }
  }
  if (catalogue.is_featured) {
    fallbackCatalogues = fallbackCatalogues.map((c) => ({
      ...c,
      is_featured: c.id === catalogue.id,
    }));
  }
  const idx = fallbackCatalogues.findIndex((c) => c.id === catalogue.id);
  if (idx >= 0) fallbackCatalogues[idx] = catalogue;
  else fallbackCatalogues.unshift(catalogue);
  return catalogue;
}

export async function serverDeleteCatalogue(id: string): Promise<void> {
  const admin = getAdminSupabase();
  if (admin) {
    await admin.from('catalogues').delete().eq('id', id);
  }
  fallbackCatalogues = fallbackCatalogues.filter((c) => c.id !== id);
}

// =============================================================================
// PRE-HOME PAGE & HOME PAGE CMS CONFIG (Stored in site_settings keys)
// =============================================================================
export async function serverGetPreHomeConfig(): Promise<PreHomeConfig> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'pre_home')
      .single();
    if (!error && data?.value) {
      return { ...initialPreHomeConfig, ...(data.value as Partial<PreHomeConfig>) };
    }
  }
  return fallbackPreHome;
}

export async function serverUpdatePreHomeConfig(config: PreHomeConfig): Promise<PreHomeConfig> {
  const admin = getAdminSupabase();
  if (admin) {
    const { error } = await admin
      .from('site_settings')
      .upsert({ key: 'pre_home', value: config }, { onConflict: 'key' });
    if (!error) return config;
  }
  fallbackPreHome = { ...config };
  return fallbackPreHome;
}

export async function serverGetHomePageConfig(): Promise<HomePageConfig> {
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'home_page')
      .single();
    if (!error && data?.value) {
      return { ...initialHomePageConfig, ...(data.value as Partial<HomePageConfig>) };
    }
  }
  return fallbackHomePage;
}

export async function serverUpdateHomePageConfig(config: HomePageConfig): Promise<HomePageConfig> {
  const admin = getAdminSupabase();
  if (admin) {
    const { error } = await admin
      .from('site_settings')
      .upsert({ key: 'home_page', value: config }, { onConflict: 'key' });
    if (!error) return config;
  }
  fallbackHomePage = { ...config };
  return fallbackHomePage;
}
