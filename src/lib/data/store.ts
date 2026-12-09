import {
  Artist,
  Artwork,
  Exhibition,
  Blog,
  Catalogue,
  Inquiry,
  Subscriber,
  SiteSettings,
  PreHomeConfig,
  HomePageConfig,
} from '@/types/database';

export const initialPreHomeConfig: PreHomeConfig = {
  enabled: true,
  quote: 'Art is a conversation without words.',
  cta_text: 'VIEW WEBSITE',
  cta_link: '/home',
  background_image: '/images/pre-home-artwork.jpg',
};

export const initialHomePageConfig: HomePageConfig = {
  // Placeholder slides until real carousel images are uploaded in CMS → Home & Pre-Home
  carousel_images: ['/images/home-hero-gallery.jpg', '/images/home-visit-gallery.jpg'],
  hero_heading: 'Art.\nIn Conversation\nWith Time.',
  hero_subheading: 'a space to discover',
  hero_cta_text: 'EXPLORE ARTWORKS',
  hero_cta_link: '/artworks',
  hero_image: '/images/home-hero-gallery.jpg',
  exhibition_eyebrow: 'UPCOMING EXHIBITION',
  exhibition_script: 'art that connects',
  digital_catalogue_title: 'Digital Catalogue',
  digital_catalogue_description: 'Explore our curated collection of works and exhibitions.',
  digital_catalogue_cta: 'VIEW CATALOGUE',
  visit_title: 'Visit Our Gallery',
  visit_subtitle: 'Experience art in person.',
  visit_cta: 'GET IN TOUCH',
  visit_image: '/images/home-visit-gallery.jpg',
};

export const initialSiteSettings: SiteSettings = {
  site_title: 'THE ART EDIT',
  tagline: 'Great Art - Better Stories',
  phone: '+91 11 2466 8676',
  email: 'hello@artsoulgallery.com',
  address: '12, Museum Road, New Delhi - 110001',
  timings: '10 AM - 7 PM (Tue - Sun)',
  stat_years: '10+',
  stat_artworks: '500+',
  stat_artists: '50+',
  stat_visitors: '100K+',
};

export const founderStatement = {
  quote: `It is my belief that art is transformational. It alters the spectrum through which we view the world—sometimes alerting, always reflecting.\n\nBy forging a connection with our minds through our sensorial perceptions, visual and otherwise, the artist reaches deep within to impact the soul - therein completing the transaction.`,
  author: 'Dr. Tarana Khubchandani',
  title: 'DIRECTOR, ART & SOUL',
};

export const initialArtists: Artist[] = [
  {
    id: '00000000-0000-0000-0000-000000000001',
    name: 'Kapil Anant',
    slug: 'kapil-anant',
    title: 'Contemporary Painter',
    bio: "Kapil Anant's work blends modernist sensibilities with rural traditions, capturing the everyday lives and stories of his community. Drawing inspiration from India's diverse landscapes, Anant's compositions merge tradition and modernity, often exploring themes of identity, community and cultural heritage through a sophisticated visual language.",
    photo_url: '/images/artist-kapil-anant.png',
    education: 'MFA, Sir J.J. School of Art',
    style: 'Modernist Folk & Abstraction',
    quote: 'Tradition is not the worship of ashes, but the preservation of fire.',
    notable_exhibitions: ['6 Realms 2025', 'India Art Fair 2024', 'Lalit Kala Akademi 2023'],
    is_featured: true,
  },
  {
    id: '00000000-0000-0000-0000-000000000002',
    name: 'Amit Lodh',
    slug: 'amit-lodh',
    title: 'Abstract Expressionist',
    bio: 'Known for dynamic indigo and earthen textures, exploring the architectural memory of industrial urban spaces.',
    photo_url: '/images/artist-amit-lodh.png',
    education: 'BFA, Delhi College of Art',
    style: 'Textural Abstraction',
    quote: 'In every texture, there is an unwritten record of human presence.',
    notable_exhibitions: ['6 Realms 2025', 'Blue Series Solo 2024'],
    is_featured: true,
  },
  {
    id: '00000000-0000-0000-0000-000000000003',
    name: 'Aparajita Kohli',
    slug: 'aparajita-kohli',
    title: 'Mixed Media Artist',
    bio: 'Investigating fragmentation, negative space, and organic meditative patterns on canvas.',
    photo_url: '/images/artist-aparajita-kohli.png',
    education: 'Faculty of Fine Arts, MSU Baroda',
    style: 'Contemporary Minimalist',
    quote: 'The space left blank holds as much weight as the mark made.',
    notable_exhibitions: ['6 Realms 2025', 'Fragments Delhi 2024'],
    is_featured: true,
  },
  {
    id: '00000000-0000-0000-0000-000000000004',
    name: 'Madan Pawar',
    slug: 'madan-pawar',
    title: 'Landscape & Architectural Artist',
    bio: 'Capturing poetic transitions of light, architectural stillness, and dusk reflections across contemporary cities.',
    photo_url: '/images/artist-madan-pawar.png',
    education: 'Sir J.J. Institute of Applied Art',
    style: 'Architectural Impressionism',
    quote: 'Shadow defines what light illuminates.',
    notable_exhibitions: ['6 Realms 2025', 'Urban Landscapes Mumbai 2024'],
    is_featured: true,
  },
  {
    id: '00000000-0000-0000-0000-000000000005',
    name: 'Suparna Mondal',
    slug: 'suparna-mondal',
    title: 'Colorist & Kinetic Painter',
    bio: 'Lyrical neo-expressionist celebrating rhythmic kinetic flows, floral harmony, and celestial movement.',
    photo_url: '/images/artist-suparna-mondal.png',
    education: 'Kala Bhavana, Santiniketan',
    style: 'Kinetic Neo-Expressionism',
    quote: 'Color is vibration; it bypasses intellect and touches feeling directly.',
    notable_exhibitions: ['6 Realms 2025', 'Rhythms of Angels Solo 2024'],
    is_featured: true,
  },
  {
    id: '00000000-0000-0000-0000-000000000006',
    name: 'Tirthraj Zala',
    slug: 'tirthraj-zala',
    title: 'Sculptor & Installation Artist',
    bio: 'Mastering sculptural volumes, raw earth pigments, and deep introspective figuration in carved stone and bronze.',
    photo_url: '/images/artist-tirthraj-zala.png',
    education: 'College of Art, New Delhi',
    style: 'Sculptural Modernism',
    quote: 'Sculpture is the art of giving weight to invisible thoughts.',
    notable_exhibitions: ['6 Realms 2025', 'Form & Flow 2024'],
    is_featured: true,
  },
];

export const initialArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Untitled 01',
    slug: 'untitled-01',
    artist_id: '00000000-0000-0000-0000-000000000001',
    artist_name: 'Kapil Anant',
    category: 'Paintings',
    medium: 'Oil and raw pigment on Belgian linen',
    dimensions: '48 x 60 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: true,
    is_highlight: true,
    image_url: '/images/artwork-untitled-01.png',
    description: 'A monumentally layered canvas interrogating depth, charcoal darkness, and soft warm earthen ochres.',
    status: 'available',
  },
  {
    id: '2',
    title: 'Blue Cityscape',
    slug: 'blue-cityscape',
    artist_id: '00000000-0000-0000-0000-000000000004',
    artist_name: 'Madan Pawar',
    category: 'Paintings',
    medium: 'Acrylic and mineral pigments on canvas',
    dimensions: '40 x 50 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: true,
    is_highlight: true,
    image_url: '/images/artwork-blue-cityscape.png',
    description: 'Architectural geometry submerged in twilight cerulean and shimmering metallic leaf reflections.',
    status: 'available',
  },
  {
    id: '3',
    title: 'Rhythms of Angels',
    slug: 'rhythms-of-angels',
    artist_id: '00000000-0000-0000-0000-000000000005',
    artist_name: 'Suparna Mondal',
    category: 'Contemporary',
    medium: 'Mixed media with impasto knife work',
    dimensions: '44 x 44 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: true,
    is_highlight: true,
    image_url: '/images/artwork-rhythms-of-angels.png',
    description: 'Kinetic brush movements invoking ascending light, organic movement, and delicate atmospheric mist.',
    status: 'available',
  },
  {
    id: '4',
    title: 'Summer Flower',
    slug: 'summer-flower',
    artist_id: '00000000-0000-0000-0000-000000000002',
    artist_name: 'Amit Lodh',
    category: 'Paintings',
    medium: 'Oil and sand on canvas',
    dimensions: '36 x 48 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: true,
    is_highlight: true,
    image_url: '/images/artwork-summer-flower.png',
    description: 'Textural botanical abstraction balancing deep earthen tones with luminous warm white planes.',
    status: 'available',
  },
  {
    id: '5',
    title: 'The Lost Light',
    slug: 'the-lost-light',
    artist_id: '00000000-0000-0000-0000-000000000004',
    artist_name: 'Madan Pawar',
    category: 'Paintings',
    medium: 'Oil and charcoal on wood panel',
    dimensions: '32 x 40 inches',
    year: '2024',
    price_text: 'On Request',
    is_featured: false,
    is_highlight: false,
    image_url: '/images/artwork-urban-solitude.png',
    description: 'An evocative study in atmospheric perspective, capturing early morning sunlight breaking through urban shadow.',
    status: 'available',
  },
  {
    id: '6',
    title: 'In Between',
    slug: 'in-between',
    artist_id: '00000000-0000-0000-0000-000000000004',
    artist_name: 'Madan Pawar',
    category: 'Mixed Media',
    medium: 'Venetian plaster, raw pigments, and oil',
    dimensions: '52 x 64 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: false,
    is_highlight: false,
    image_url: '/images/artwork-timeless-expression.png',
    description: 'Intricately textured balance of neutral greys, soft ochres, and expressive linear interruptions.',
    status: 'available',
  },
  {
    id: '7',
    title: 'Zifiaan',
    slug: 'zifiaan',
    artist_id: '00000000-0000-0000-0000-000000000006',
    artist_name: 'Tirthraj Zala',
    category: 'Contemporary',
    medium: 'Mixed media on Belgian canvas',
    dimensions: '48 x 48 inches',
    year: '2025',
    price_text: 'On Request',
    is_featured: false,
    is_highlight: false,
    image_url: '/images/artwork-silent-bloom.png',
    description: 'Rich organic gold leaf and earthy oil glazes exploring ancient mythological resonance.',
    status: 'available',
  },
  {
    id: '8',
    title: 'Fragments',
    slug: 'fragments',
    artist_id: '00000000-0000-0000-0000-000000000003',
    artist_name: 'Aparajita Kohli',
    category: 'Installations',
    medium: 'Suspended canvas panels and metallic wire',
    dimensions: 'Variable dimensions',
    year: '2025',
    price_text: 'On Request',
    is_featured: false,
    is_highlight: false,
    image_url: '/images/artwork-fragments-of-joy.png',
    description: 'An immersive spatial dialogue questioning the boundaries of the traditional picture plane.',
    status: 'available',
  },
];

export const initialExhibitions: Exhibition[] = [
  {
    id: '1',
    title: '6 REALMS',
    slug: '6-realms',
    status: 'current',
    date_start: '12 APR',
    date_end: '31 MAY 2025',
    time_info: '10 AM - 7 PM (Tue - Sun)',
    location: 'The Gallery, New Delhi',
    description: 'Six contemporary artists. Six unique voices. One exhibition celebrating warmth, optimism and joy. Featuring monumental works, sculptural installations, and curated artist dialogues.',
    banner_image: '/images/artwork-6realms-grid.png',
    curator_note: 'Curated by the Gallery Fellows, uniting six vanguard contemporary Indian voices exploring shared sensibilities of optimism and warmth.',
  },
  {
    id: '2',
    title: 'Art & AI - Panel Discussion',
    slug: 'art-and-ai-panel-discussion',
    status: 'current',
    date_start: '04 DEC',
    date_end: '15 DEC 2026',
    time_info: '5 PM - 7:30 PM',
    location: 'The Gallery, New Delhi',
    description: 'An engaging panel discussion exploring the intersection of contemporary fine art, human creativity, and artificial intelligence.',
    banner_image: '/images/revised-visit-gallery.png',
    curator_note: 'Recorded live symposium with artists, curators, and technologists.',
  },
  {
    id: '3',
    title: 'Beyond Boundaries',
    slug: 'beyond-boundaries',
    status: 'upcoming',
    date_start: '15 JUN',
    date_end: '30 JUL 2025',
    time_info: '11 AM - 7 PM',
    location: 'The Gallery, New Delhi',
    description: 'Cross-genre explorations pushing painting past traditional two-dimensional boundaries into architectural space.',
    banner_image: '/images/revised-visit-gallery.png',
    curator_note: 'An ambitious dialogue between painting and architectural site-specificity.',
  },
  {
    id: '3',
    title: 'Form & Flow',
    slug: 'form-and-flow',
    status: 'upcoming',
    date_start: '15 AUG',
    date_end: '30 SEP 2025',
    time_info: '10 AM - 7 PM',
    location: 'The Gallery, New Delhi',
    description: 'Investigating fluid stone, cast bronze, and kinetic sculpture in conversation with minimal painting.',
    banner_image: '/images/artwork-eternal-forms.png',
    curator_note: 'Features 18 new sculptures by leading contemporary Indian sculptors.',
  },
  {
    id: '4',
    title: 'In Harmony (2024)',
    slug: 'in-harmony-2024',
    status: 'past',
    date_start: '10 NOV',
    date_end: '20 DEC 2024',
    time_info: '10 AM - 7 PM',
    location: 'The Gallery, New Delhi',
    description: 'An archival retrospective uniting modern masters with emerging voices in a celebration of lyrical balance.',
    banner_image: '/images/exhibition-fragments-room.png',
    curator_note: 'Documented in our 2024 archival volume.',
  },
];

export const initialBlogs: Blog[] = [
  {
    id: '1',
    title: 'The Beauty of Abstraction',
    slug: 'the-beauty-of-abstraction',
    category: 'ART & CULTURE',
    published_at: '11 Jun 2025',
    read_time: '5 min read',
    author_name: 'Curatorial Team',
    excerpt: 'How abstract forms transcend linguistic boundaries and awaken instinctive emotional resonance in contemporary architectural spaces.',
    content: `Abstract art does not imitate reality; it constructs an intimate dialect between viewer and medium. By stripping away figurative confines, artists invite contemplation of color, weight, tension, and emotion.

In contemporary collecting, abstraction serves as both an aesthetic centerpiece and an intellectual anchor. When standing before a canvas loaded with deliberate texture, the eye does not look for objects it knows; rather, the mind registers rhythm, pace, temperature, and quietude.

At THE ART EDIT, our ongoing curation explores how natural earth pigments—warm ivory, pale taupe, raw umber, and charcoal—reconnect urban domestic interiors with tactile authenticity.`,
    cover_image: '/images/journal-brush-cup.png',
    is_published: true,
  },
  {
    id: '2',
    title: 'Art in the Modern World',
    slug: 'art-in-the-modern-world',
    category: 'EXHIBITIONS',
    published_at: '05 Jun 2025',
    read_time: '6 min read',
    author_name: 'Curatorial Team',
    excerpt: 'Spatial choreography, curated illumination, and narrative rhythm: the subtle architecture of unforgettable gallery experiences.',
    content: `An exhibition is far more than artworks hung along clean walls. It is a spatial symphony where light temperature, sightlines, acoustics, and pacing determine whether a visitor merely browses or experiences a lasting emotional communion with the curation.

In '6 Realms', our curators designed the architectural flow to alternate between expansive panoramic perspectives and intimate alcoves, allowing collectors to pause, breathe, and reflect in stillness.`,
    cover_image: '/images/artwork-6realms-grid.png',
    is_published: true,
  },
  {
    id: '3',
    title: 'Collecting Art Today',
    slug: 'collecting-art-today',
    category: 'ART HISTORY',
    published_at: '29 May 2025',
    read_time: '4 min read',
    author_name: 'Dr. Tarana Khubchandani',
    excerpt: 'Guiding modern patrons on building meaningful, enduring collections that reflect personal vision and cultural heritage.',
    content: `Collecting fine art is an act of cultural patronage and personal self-discovery. A true collection is not gathered to follow market speculation; it is built through emotional resonance, deep dialogue with creators, and an understanding of materiality.

Whether acquiring your first canvas or expanding a legacy foundation, focus on work that challenges, calms, and endures across generations.`,
    cover_image: '/images/catalogue-6realms-book.png',
    is_published: true,
  },
];

export const initialCatalogues: Catalogue[] = [
  {
    id: 'cat-1',
    title: '6 Realms',
    slug: '6-realms-2025',
    description:
      'A celebration of contemporary art, 6 Realms brings together six distinguished artists in a vibrant exploration of optimism, warmth, and joy.',
    year: '2025',
    pdf_url: '/The Art Edit Revised Design 2-1.pdf',
    cover_image: '/images/catalogue-6realms-book.png',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'cat-2',
    title: 'In Harmony',
    slug: 'in-harmony-2024',
    description:
      'An archival monograph documenting dialogues between contemporary narrative painters and sculptural form.',
    year: '2024',
    pdf_url: '/The Art Edit Revised Design 2-1.pdf',
    cover_image: '/images/artwork-6realms-grid.png',
    is_featured: false,
    is_active: true,
  },
  {
    id: 'cat-3',
    title: 'Layers',
    slug: 'layers-2023',
    description:
      'A study of materiality, cast bronze, carved stone, and spatial stillness across contemporary Indian sculpture.',
    year: '2023',
    pdf_url: '/The Art Edit Revised Design 2-1.pdf',
    cover_image: '/images/catalogue-layers-2023.jpg',
    is_featured: false,
    is_active: true,
  },
  {
    id: 'cat-4',
    title: 'Traditions Reimagined',
    slug: 'traditions-reimagined-2022',
    description:
      'Tracing how timeless mineral pigments and architectural abstraction carry heritage forward into modern practice.',
    year: '2022',
    pdf_url: '/The Art Edit Revised Design 2-1.pdf',
    cover_image: '/images/artwork-untitled-01.png',
    is_featured: false,
    is_active: true,
  },
];

export const initialCatalogue: Catalogue = initialCatalogues[0];

// In-Memory state with revised data
let mockArtworks: Artwork[] = [...initialArtworks];
let mockArtists: Artist[] = [...initialArtists];
let mockExhibitions: Exhibition[] = [...initialExhibitions];
let mockBlogs: Blog[] = [...initialBlogs];
let mockCatalogue: Catalogue = { ...initialCatalogue };
let mockInquiries: Inquiry[] = [
  {
    id: '1',
    full_name: 'Siddharth Roy',
    email: 'siddharth@example.com',
    subject: 'Acquisition: Untitled 01 by Rohan Kapoor',
    message: 'Interested in acquiring this work from the 6 Realms exhibition. Please share dimensions, provenance, and viewing availability.',
    status: 'new',
    created_at: new Date().toISOString(),
  },
];
let mockSubscribers: Subscriber[] = [
  { id: '1', email: 'collector@fineart.org', subscribed_at: new Date().toISOString() },
  { id: '2', email: 'patron@delhicollects.in', subscribed_at: new Date().toISOString() },
];
let mockSettings: SiteSettings = { ...initialSiteSettings };

// =============================================================================
// CLIENT-SIDE API ADAPTERS (Zero direct DB access; all calls go through /api/*)
// =============================================================================

export async function uploadMediaFile(
  file: File,
  entityType: string = 'artwork',
  bucket: 'gallery-media' | 'gallery-docs' = 'gallery-media'
): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('entityType', entityType);
  formData.append('bucket', bucket);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Upload failed');
  }

  const data = await res.json();
  return data.url;
}

export async function fetchArtworks(): Promise<Artwork[]> {
  try {
    const res = await fetch('/api/artworks', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.artworks || mockArtworks;
    }
  } catch {}
  return mockArtworks;
}

export async function fetchArtworkBySlug(slug: string): Promise<Artwork | null> {
  const artworks = await fetchArtworks();
  return artworks.find((a) => a.slug === slug) || null;
}

export async function saveArtwork(artwork: Artwork): Promise<Artwork> {
  const res = await fetch('/api/artworks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(artwork),
  });
  if (res.ok) {
    const data = await res.json();
    return data.artwork;
  }
  throw new Error('Failed to save artwork');
}

export async function removeArtwork(id: string): Promise<void> {
  const res = await fetch(`/api/artworks?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete artwork');
}

export async function fetchArtists(): Promise<Artist[]> {
  try {
    const res = await fetch('/api/artists', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.artists || mockArtists;
    }
  } catch {}
  return mockArtists;
}

export async function fetchArtistBySlug(slug: string): Promise<Artist | null> {
  const artists = await fetchArtists();
  return artists.find((a) => a.slug === slug) || null;
}

export async function saveArtist(artist: Artist): Promise<Artist> {
  const res = await fetch('/api/artists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(artist),
  });
  if (res.ok) {
    const data = await res.json();
    return data.artist;
  }
  throw new Error('Failed to save artist');
}

export async function fetchExhibitions(): Promise<Exhibition[]> {
  try {
    const res = await fetch('/api/exhibitions', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.exhibitions || mockExhibitions;
    }
  } catch {}
  return mockExhibitions;
}

export async function saveExhibition(exhibition: Exhibition): Promise<Exhibition> {
  const res = await fetch('/api/exhibitions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(exhibition),
  });
  if (res.ok) {
    const data = await res.json();
    return data.exhibition;
  }
  throw new Error('Failed to save exhibition');
}

export async function removeExhibition(id: string): Promise<void> {
  const res = await fetch(`/api/exhibitions?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Failed to delete exhibition');
  }
}

export async function fetchBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch('/api/blogs', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.blogs || mockBlogs;
    }
  } catch {}
  return mockBlogs;
}

export async function fetchBlogBySlug(slug: string): Promise<Blog | null> {
  const blogs = await fetchBlogs();
  return blogs.find((b) => b.slug === slug) || null;
}

export async function saveBlog(blog: Blog): Promise<Blog> {
  const res = await fetch('/api/blogs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog),
  });
  if (res.ok) {
    const data = await res.json();
    return data.blog;
  }
  throw new Error('Failed to save article');
}

export async function submitInquiry(
  inquiry: Omit<Inquiry, 'id' | 'status' | 'created_at'>
): Promise<Inquiry> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiry),
  });
  if (res.ok) {
    const data = await res.json();
    return data.inquiry;
  }
  return {
    ...inquiry,
    id: `inq-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString(),
  };
}

export async function fetchInquiries(): Promise<Inquiry[]> {
  try {
    const res = await fetch('/api/inquiries', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.inquiries || [];
    }
  } catch {}
  return [];
}

export async function addSubscriber(email: string): Promise<boolean> {
  try {
    const res = await fetch('/api/subscribers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchSubscribers(): Promise<Subscriber[]> {
  try {
    const res = await fetch('/api/subscribers', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.subscribers || [];
    }
  } catch {}
  return [];
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const res = await fetch('/api/settings', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.settings || mockSettings;
    }
  } catch {}
  return mockSettings;
}

export async function updateSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  const res = await fetch('/api/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  if (res.ok) {
    const data = await res.json();
    return data.settings;
  }
  throw new Error('Failed to update settings');
}

export async function fetchCatalogues(includeInactive = false): Promise<Catalogue[]> {
  try {
    const query = includeInactive ? '?all=true' : '';
    const res = await fetch(`/api/catalogues${query}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.catalogues || initialCatalogues;
    }
  } catch {}
  return initialCatalogues;
}

export async function saveCatalogue(catalogue: Catalogue): Promise<Catalogue> {
  const res = await fetch('/api/catalogues', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(catalogue),
  });
  if (res.ok) {
    const data = await res.json();
    return data.catalogue;
  }
  throw new Error('Failed to save catalogue');
}

export async function removeCatalogue(id: string): Promise<void> {
  const res = await fetch(`/api/catalogues?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete catalogue');
}

export async function fetchPreHomeConfig(): Promise<PreHomeConfig> {
  try {
    const res = await fetch('/api/pre-home', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.config || initialPreHomeConfig;
    }
  } catch {}
  return initialPreHomeConfig;
}

export async function updatePreHomeConfig(config: PreHomeConfig): Promise<PreHomeConfig> {
  const res = await fetch('/api/pre-home', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(config),
  });
  if (res.ok) {
    const data = await res.json();
    return data.config;
  }
  throw new Error('Failed to update pre-home settings');
}

export async function fetchHomePageConfig(): Promise<HomePageConfig> {
  try {
    const res = await fetch('/api/home-page', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      return data.config || initialHomePageConfig;
    }
  } catch {}
  return initialHomePageConfig;
}

export async function updateHomePageConfig(config: HomePageConfig): Promise<HomePageConfig> {
  const res = await fetch('/api/home-page', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(config),
  });
  if (res.ok) {
    const data = await res.json();
    return data.config;
  }
  throw new Error('Failed to update home page settings');
}
