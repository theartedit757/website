-- ==============================================================================
-- THE ART EDIT - PRODUCTION SUPABASE DATABASE ARCHITECTURE & RLS POLICIES
-- ==============================================================================
-- Run this script in your Supabase Dashboard -> SQL Editor.
-- It creates all tables, indexes, triggers, storage policies, RLS rules, and seed data.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- 1. ARTISTS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.artists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    title TEXT DEFAULT 'Contemporary Artist',
    bio TEXT NOT NULL,
    photo_url TEXT,
    education TEXT,
    style TEXT,
    quote TEXT,
    notable_exhibitions TEXT[],
    is_featured BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_artists_slug ON public.artists(slug);
CREATE INDEX IF NOT EXISTS idx_artists_featured ON public.artists(is_featured);

DROP TRIGGER IF EXISTS trg_artists_updated_at ON public.artists;
CREATE TRIGGER trg_artists_updated_at
    BEFORE UPDATE ON public.artists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 2. ARTWORKS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.artworks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    artist_id UUID REFERENCES public.artists(id) ON DELETE SET NULL,
    artist_name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Paintings',
    medium TEXT,
    dimensions TEXT,
    year TEXT DEFAULT '2025',
    price_text TEXT DEFAULT 'On Request',
    is_featured BOOLEAN DEFAULT false,
    is_highlight BOOLEAN DEFAULT false,
    image_url TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'available' CHECK (status IN ('available', 'on_exhibition', 'sold')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_artworks_slug ON public.artworks(slug);
CREATE INDEX IF NOT EXISTS idx_artworks_category ON public.artworks(category);
CREATE INDEX IF NOT EXISTS idx_artworks_featured ON public.artworks(is_featured);
CREATE INDEX IF NOT EXISTS idx_artworks_artist_id ON public.artworks(artist_id);

DROP TRIGGER IF EXISTS trg_artworks_updated_at ON public.artworks;
CREATE TRIGGER trg_artworks_updated_at
    BEFORE UPDATE ON public.artworks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 3. EXHIBITIONS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.exhibitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'current', 'past')),
    date_start TEXT NOT NULL,
    date_end TEXT NOT NULL,
    time_info TEXT DEFAULT '10 AM - 7 PM',
    location TEXT DEFAULT 'The Gallery, New Delhi',
    description TEXT NOT NULL,
    banner_image TEXT NOT NULL,
    gallery_images TEXT[] DEFAULT '{}',
    video_url TEXT,
    curator_note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.exhibitions ADD COLUMN IF NOT EXISTS gallery_images TEXT[] DEFAULT '{}';
ALTER TABLE public.exhibitions ADD COLUMN IF NOT EXISTS video_url TEXT;

CREATE INDEX IF NOT EXISTS idx_exhibitions_slug ON public.exhibitions(slug);
CREATE INDEX IF NOT EXISTS idx_exhibitions_status ON public.exhibitions(status);

DROP TRIGGER IF EXISTS trg_exhibitions_updated_at ON public.exhibitions;
CREATE TRIGGER trg_exhibitions_updated_at
    BEFORE UPDATE ON public.exhibitions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 4. BLOGS / JOURNAL TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.blogs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL DEFAULT 'ART & CULTURE',
    published_at TEXT DEFAULT '11 Jun 2025',
    read_time TEXT DEFAULT '5 min read',
    author_name TEXT DEFAULT 'Curatorial Team',
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover_image TEXT NOT NULL,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_published ON public.blogs(is_published);

DROP TRIGGER IF EXISTS trg_blogs_updated_at ON public.blogs;
CREATE TRIGGER trg_blogs_updated_at
    BEFORE UPDATE ON public.blogs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 5. DIGITAL CATALOGUES TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.catalogues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE,
    description TEXT NOT NULL,
    year TEXT DEFAULT '2025',
    pdf_url TEXT NOT NULL,
    cover_image TEXT NOT NULL,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

DROP TRIGGER IF EXISTS trg_catalogues_updated_at ON public.catalogues;
CREATE TRIGGER trg_catalogues_updated_at
    BEFORE UPDATE ON public.catalogues
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 6. INQUIRIES & VIEWING SESSIONS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    artwork_id UUID REFERENCES public.artworks(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(status);

-- ==============================================================================
-- 7. NEWSLETTER SUBSCRIBERS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 8. SITE SETTINGS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
    BEFORE UPDATE ON public.site_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 9. MEDIA ASSETS REGISTRY TABLE (Tracks Supabase Storage Uploads)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    bucket TEXT NOT NULL DEFAULT 'gallery-media',
    storage_path TEXT UNIQUE NOT NULL,
    public_url TEXT NOT NULL,
    mime_type TEXT,
    size_bytes BIGINT,
    entity_type TEXT, -- 'artwork', 'artist', 'exhibition', 'blog', 'catalogue'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES - STRICT ACCESS CONTROL
-- ==============================================================================
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exhibitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalogues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running script
-- Drop existing policies ONLY on THE ART EDIT tables if re-running script
DO $$
DECLARE
    pol RECORD;
BEGIN
    FOR pol IN
        SELECT schemaname, tablename, policyname
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename IN (
            'artists', 'artworks', 'exhibitions', 'blogs',
            'catalogues', 'inquiries', 'subscribers', 'site_settings', 'media_assets'
          )
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', pol.policyname, pol.schemaname, pol.tablename);
    END LOOP;
END $$;

-- Public Read Policies (Read-only for published/public catalog data)
CREATE POLICY "Public can view artists" ON public.artists FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public can view artworks" ON public.artworks FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public can view exhibitions" ON public.exhibitions FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public can view published blogs" ON public.blogs FOR SELECT TO anon, authenticated USING (is_published = true);
CREATE POLICY "Public can view active catalogues" ON public.catalogues FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public can view site settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public can view media assets" ON public.media_assets FOR SELECT TO anon, authenticated USING (true);

-- Public Insert-Only Policies for Visitor Forms (No SELECT for anon to protect PII)
CREATE POLICY "Public can submit inquiries" ON public.inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Public can subscribe to newsletter" ON public.subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Authenticated Admin Full Access Policies
CREATE POLICY "Authenticated admins full access to artists" ON public.artists FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to artworks" ON public.artworks FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to exhibitions" ON public.exhibitions FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to blogs" ON public.blogs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to catalogues" ON public.catalogues FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to inquiries" ON public.inquiries FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to subscribers" ON public.subscribers FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to site_settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated admins full access to media_assets" ON public.media_assets FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ==============================================================================
-- SUPABASE STORAGE BUCKETS & STORAGE RLS POLICIES
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery-media', 'gallery-media', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery-docs', 'gallery-docs', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read access for gallery-media" ON storage.objects;
CREATE POLICY "Public read access for gallery-media"
ON storage.objects FOR SELECT TO public
USING (bucket_id IN ('gallery-media', 'gallery-docs'));

DROP POLICY IF EXISTS "Authenticated upload access for gallery-media" ON storage.objects;
CREATE POLICY "Authenticated upload access for gallery-media"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id IN ('gallery-media', 'gallery-docs'));

DROP POLICY IF EXISTS "Authenticated update/delete for gallery-media" ON storage.objects;
CREATE POLICY "Authenticated update/delete for gallery-media"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id IN ('gallery-media', 'gallery-docs'));

DROP POLICY IF EXISTS "Authenticated delete for gallery-media" ON storage.objects;
CREATE POLICY "Authenticated delete for gallery-media"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id IN ('gallery-media', 'gallery-docs'));

-- ==============================================================================
-- SEED INITIAL DATA (Pointing to Supabase Storage Public URLs)
-- ==============================================================================
INSERT INTO public.artists (id, name, slug, title, bio, photo_url, education, style, quote, notable_exhibitions, is_featured)
VALUES 
(
    '00000000-0000-0000-0000-000000000001',
    'Kapil Anant',
    'kapil-anant',
    'Contemporary Painter',
    'Kapil Anant''s work blends modernist sensibilities with rural traditions, capturing the everyday lives and stories of his community. Drawing inspiration from India''s diverse landscapes, Anant''s compositions merge tradition and modernity, often exploring themes of identity, community and cultural heritage through a sophisticated visual language.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-kapil-anant.png',
    'MFA, Sir J.J. School of Art',
    'Modernist Folk & Abstraction',
    'Tradition is not the worship of ashes, but the preservation of fire.',
    ARRAY['6 Realms 2025', 'India Art Fair 2024', 'Lalit Kala Akademi 2023'],
    true
),
(
    '00000000-0000-0000-0000-000000000002',
    'Amit Lodh',
    'amit-lodh',
    'Abstract Expressionist',
    'Known for dynamic indigo and earthen textures, exploring the architectural memory of industrial urban spaces.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-amit-lodh.png',
    'BFA, Delhi College of Art',
    'Textural Abstraction',
    'In every texture, there is an unwritten record of human presence.',
    ARRAY['6 Realms 2025', 'Blue Series Solo 2024'],
    true
),
(
    '00000000-0000-0000-0000-000000000003',
    'Aparajita Kohli',
    'aparajita-kohli',
    'Mixed Media Artist',
    'Investigating fragmentation, negative space, and organic meditative patterns on canvas.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-aparajita-kohli.png',
    'Faculty of Fine Arts, MSU Baroda',
    'Contemporary Minimalist',
    'The space left blank holds as much weight as the mark made.',
    ARRAY['6 Realms 2025', 'Fragments Delhi 2024'],
    true
),
(
    '00000000-0000-0000-0000-000000000004',
    'Madan Pawar',
    'madan-pawar',
    'Landscape & Architectural Artist',
    'Capturing poetic transitions of light, architectural stillness, and dusk reflections across contemporary cities.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-madan-pawar.png',
    'Sir J.J. Institute of Applied Art',
    'Architectural Impressionism',
    'Shadow defines what light illuminates.',
    ARRAY['6 Realms 2025', 'Urban Landscapes Mumbai 2024'],
    true
),
(
    '00000000-0000-0000-0000-000000000005',
    'Suparna Mondal',
    'suparna-mondal',
    'Colorist & Kinetic Painter',
    'Lyrical neo-expressionist celebrating rhythmic kinetic flows, floral harmony, and celestial movement.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-suparna-mondal.png',
    'Kala Bhavana, Santiniketan',
    'Kinetic Neo-Expressionism',
    'Color is vibration; it bypasses intellect and touches feeling directly.',
    ARRAY['6 Realms 2025', 'Rhythms of Angels Solo 2024'],
    true
),
(
    '00000000-0000-0000-0000-000000000006',
    'Tirthraj Zala',
    'tirthraj-zala',
    'Sculptor & Installation Artist',
    'Mastering sculptural volumes, raw earth pigments, and deep introspective figuration in carved stone and bronze.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artist-tirthraj-zala.png',
    'College of Art, New Delhi',
    'Sculptural Modernism',
    'Sculpture is the art of giving weight to invisible thoughts.',
    ARRAY['6 Realms 2025', 'Form & Flow 2024'],
    true
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.artworks (title, slug, artist_id, artist_name, category, medium, dimensions, year, price_text, is_featured, is_highlight, image_url, description, status)
VALUES 
(
    'Untitled 01',
    'untitled-01',
    '00000000-0000-0000-0000-000000000001',
    'Rohan Kapoor',
    'Paintings',
    'Oil and raw pigment on Belgian linen',
    '48 x 60 inches',
    '2025',
    'On Request',
    true,
    true,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-untitled-01.png',
    'A monumentally layered canvas interrogating depth, charcoal darkness, and soft warm earthen ochres.',
    'available'
),
(
    'Blue Cityscape',
    'blue-cityscape',
    '00000000-0000-0000-0000-000000000004',
    'Madan Pawar',
    'Paintings',
    'Acrylic and mineral pigments on canvas',
    '40 x 50 inches',
    '2025',
    'On Request',
    true,
    true,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-blue-cityscape.png',
    'Architectural geometry submerged in twilight cerulean and shimmering metallic leaf reflections.',
    'available'
),
(
    'Rhythms of Angels',
    'rhythms-of-angels',
    '00000000-0000-0000-0000-000000000005',
    'Suparna Mondal',
    'Contemporary',
    'Mixed media with impasto knife work',
    '44 x 44 inches',
    '2025',
    'On Request',
    true,
    true,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-rhythms-of-angels.png',
    'Kinetic brush movements invoking ascending light, organic movement, and delicate atmospheric mist.',
    'available'
),
(
    'Summer Flower',
    'summer-flower',
    '00000000-0000-0000-0000-000000000002',
    'Amit Lodh',
    'Paintings',
    'Oil and sand on canvas',
    '36 x 48 inches',
    '2025',
    'On Request',
    true,
    true,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-summer-flower.png',
    'Textural botanical abstraction balancing deep earthen tones with luminous warm white planes.',
    'available'
),
(
    'The Lost Light',
    'the-lost-light',
    '00000000-0000-0000-0000-000000000004',
    'Madan Pawar',
    'Paintings',
    'Oil and charcoal on wood panel',
    '32 x 40 inches',
    '2024',
    'On Request',
    false,
    false,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-urban-solitude.png',
    'An evocative study in atmospheric perspective, capturing early morning sunlight breaking through urban shadow.',
    'available'
),
(
    'In Between',
    'in-between',
    '00000000-0000-0000-0000-000000000004',
    'Madan Pawar',
    'Mixed Media',
    'Venetian plaster, raw pigments, and oil',
    '52 x 64 inches',
    '2025',
    'On Request',
    false,
    false,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-timeless-expression.png',
    'Intricately textured balance of neutral greys, soft ochres, and expressive linear interruptions.',
    'available'
),
(
    'Zifiaan',
    'zifiaan',
    NULL,
    'Minesh Mehta',
    'Contemporary',
    'Mixed media on Belgian canvas',
    '48 x 48 inches',
    '2025',
    'On Request',
    false,
    false,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-silent-bloom.png',
    'Rich organic gold leaf and earthy oil glazes exploring ancient mythological resonance.',
    'available'
),
(
    'Fragments',
    'fragments',
    '00000000-0000-0000-0000-000000000003',
    'Aparajita Kohli',
    'Installations',
    'Suspended canvas panels and metallic wire',
    'Variable dimensions',
    '2025',
    'On Request',
    false,
    false,
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-fragments-of-joy.png',
    'An immersive spatial dialogue questioning the boundaries of the traditional picture plane.',
    'available'
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.exhibitions (title, slug, status, date_start, date_end, time_info, location, description, banner_image, curator_note)
VALUES
(
    '6 REALMS',
    '6-realms',
    'current',
    '12 APR',
    '31 MAY 2025',
    '10 AM - 7 PM (Tue - Sun)',
    'The Gallery, New Delhi',
    'Six contemporary artists. Six unique voices. One exhibition celebrating warmth, optimism and joy. Featuring monumental works, sculptural installations, and curated artist dialogues.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-6realms-grid.png',
    'Curated by the Gallery Fellows, uniting six vanguard contemporary Indian voices.'
),
(
    'Beyond Boundaries',
    'beyond-boundaries',
    'upcoming',
    '15 JUN',
    '30 JUL 2025',
    '11 AM - 7 PM',
    'The Gallery, New Delhi',
    'Cross-genre explorations pushing painting past traditional two-dimensional boundaries into architectural space.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/revised-visit-gallery.png',
    'An ambitious dialogue between painting and architectural site-specificity.'
),
(
    'Form & Flow',
    'form-and-flow',
    'upcoming',
    '15 AUG',
    '30 SEP 2025',
    '10 AM - 7 PM',
    'The Gallery, New Delhi',
    'Investigating fluid stone, cast bronze, and kinetic sculpture in conversation with minimal painting.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-eternal-forms.png',
    'Features 18 new sculptures by leading contemporary Indian sculptors.'
),
(
    'In Harmony (2024)',
    'in-harmony-2024',
    'past',
    '10 NOV',
    '20 DEC 2024',
    '10 AM - 7 PM',
    'The Gallery, New Delhi',
    'An archival retrospective uniting modern masters with emerging voices in a celebration of lyrical balance.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/exhibition-fragments-room.png',
    'Documented in our 2024 archival volume.'
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.blogs (title, slug, category, published_at, read_time, author_name, excerpt, content, cover_image, is_published)
VALUES
(
    'The Beauty of Abstraction',
    'the-beauty-of-abstraction',
    'ART & CULTURE',
    '11 Jun 2025',
    '5 min read',
    'Curatorial Team',
    'How abstract forms transcend linguistic boundaries and awaken instinctive emotional resonance in contemporary architectural spaces.',
    E'Abstract art does not imitate reality; it constructs an intimate dialect between viewer and medium. By stripping away figurative confines, artists invite contemplation of color, weight, tension, and emotion.\n\nIn contemporary collecting, abstraction serves as both an aesthetic centerpiece and an intellectual anchor. When standing before a canvas loaded with deliberate texture, the eye does not look for objects it knows; rather, the mind registers rhythm, pace, temperature, and quietude.\n\nAt THE ART EDIT, our ongoing curation explores how natural earth pigments—warm ivory, pale taupe, raw umber, and charcoal—reconnect urban domestic interiors with tactile authenticity.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/journal-brush-cup.png',
    true
),
(
    'Art in the Modern World',
    'art-in-the-modern-world',
    'EXHIBITIONS',
    '05 Jun 2025',
    '6 min read',
    'Curatorial Team',
    'Spatial choreography, curated illumination, and narrative rhythm: the subtle architecture of unforgettable gallery experiences.',
    E'An exhibition is far more than artworks hung along clean walls. It is a spatial symphony where light temperature, sightlines, acoustics, and pacing determine whether a visitor merely browses or experiences a lasting emotional communion with the curation.\n\nIn ''6 Realms'', our curators designed the architectural flow to alternate between expansive panoramic perspectives and intimate alcoves, allowing collectors to pause, breathe, and reflect in stillness.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/artwork-6realms-grid.png',
    true
),
(
    'Collecting Art Today',
    'collecting-art-today',
    'ART HISTORY',
    '29 May 2025',
    '4 min read',
    'Dr. Tarana Khubchandani',
    'Guiding modern patrons on building meaningful, enduring collections that reflect personal vision and cultural heritage.',
    E'Collecting fine art is an act of cultural patronage and personal self-discovery. A true collection is not gathered to follow market speculation; it is built through emotional resonance, deep dialogue with creators, and an understanding of materiality.\n\nWhether acquiring your first canvas or expanding a legacy foundation, focus on work that challenges, calms, and endures across generations.',
    'https://lhfxdmimkiwlczcuzrhw.supabase.co/storage/v1/object/public/gallery-media/catalogue-6realms-book.png',
    true
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.catalogues (title, slug, description, year, pdf_url, cover_image, is_featured, is_active)
VALUES
(
    '6 Realms',
    '6-realms-2025',
    'A celebration of contemporary art, 6 Realms brings together six distinguished artists in a vibrant exploration of optimism, warmth, and joy.',
    '2025',
    '/The Art Edit Revised Design 2-1.pdf',
    '/images/catalogue-6realms-book.png',
    true,
    true
),
(
    'In Harmony',
    'in-harmony-2024',
    'An archival monograph documenting dialogues between contemporary narrative painters and sculptural form.',
    '2024',
    '/The Art Edit Revised Design 2-1.pdf',
    '/images/artwork-6realms-grid.png',
    false,
    true
),
(
    'Layers',
    'layers-2023',
    'A study of materiality, cast bronze, carved stone, and spatial stillness across contemporary Indian sculpture.',
    '2023',
    '/The Art Edit Revised Design 2-1.pdf',
    '/images/catalogue-layers-2023.jpg',
    false,
    true
),
(
    'Traditions Reimagined',
    'traditions-reimagined-2022',
    'Tracing how timeless mineral pigments and architectural abstraction carry heritage forward into modern practice.',
    '2022',
    '/The Art Edit Revised Design 2-1.pdf',
    '/images/artwork-untitled-01.png',
    false,
    true
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.site_settings (key, value)
VALUES
(
    'general',
    '{
        "site_title": "THE ART EDIT",
        "tagline": "Great Art - Better Stories",
        "phone": "+91 11 2466 8676",
        "email": "hello@artsoulgallery.com",
        "address": "12, Museum Road, New Delhi - 110001",
        "timings": "10 AM - 7 PM (Tue - Sun)",
        "stat_years": "10+",
        "stat_artworks": "500+",
        "stat_artists": "50+",
        "stat_visitors": "100K+"
    }'::jsonb
),
(
    'pre_home',
    '{
        "enabled": true,
        "quote": "Art is a conversation without words.",
        "cta_text": "VIEW WEBSITE",
        "cta_link": "/home",
        "background_image": "/images/pre-home-artwork.jpg"
    }'::jsonb
),
(
    'home_page',
    '{
        "hero_heading": "Art.\nIn Conversation\nWith Time.",
        "hero_subheading": "a space to discover",
        "hero_cta_text": "EXPLORE ARTWORKS",
        "hero_cta_link": "/artworks",
        "hero_image": "/images/home-hero-gallery.jpg",
        "exhibition_eyebrow": "UPCOMING EXHIBITION",
        "exhibition_script": "art that connects",
        "digital_catalogue_title": "Digital Catalogue",
        "digital_catalogue_description": "Explore our curated collection of works and exhibitions.",
        "digital_catalogue_cta": "VIEW CATALOGUE",
        "visit_title": "Visit Our Gallery",
        "visit_subtitle": "Experience art in person.",
        "visit_cta": "GET IN TOUCH",
        "visit_image": "/images/home-visit-gallery.jpg"
    }'::jsonb
)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
