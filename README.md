# THE ART EDIT — Fine Art Gallery & Curatorial CMS

A luxury, high-performance contemporary art gallery website and integrated Content Management System (CMS) designed and implemented to exact pixel fidelity matching the design mockups in `The Art Edit Design & Layout.pdf` and `The Gallery Blog Editorial Mockup.png`.

---

## 🎨 Design System & Palette

Engineered from the exact color distribution defined on Page 1 of the specification:

| Color Role | Hex Code | Purpose / Distribution |
|---|---|---|
| **Warm Ivory** | `#F6E9DC` | Primary website background (55%) |
| **Champagne Beige** | `#E8D0C0` | Section backgrounds, card containers (20%) |
| **Muted Sand** | `#D9BFA8` | Secondary accents, subtle highlights, metadata |
| **Warm Walnut Brown** | `#604028` | Primary CTA buttons, overlays, accent sections (5%) |
| **Espresso Black** | `#271D15` | Hero backdrop, dark sections, footer, typography (10%) |
| **Pure White** | `#FFFFFF` | Image frames, high-contrast badges (10%) |

- **Typography**: Cormorant Garamond & Playfair Display for editorial serifs, Plus Jakarta Sans for UI.

---

## 🏛️ Public Pages Implemented

1. **Homepage (`/`)**
   - Hero banner with gallery hall backdrop, "Art Lives Here / Discover. Experience. Collect."
   - Explore Collections (Portraits, Abstract, Floral, Figurative)
   - Featured Artwork spotlight with curator's notes
   - Represented Artists showcase & directory link
   - Upcoming Exhibition countdown & details ("Fragments of Joy" / "Threads of Time")
   - Gallery Highlights with direct "Enquire" drawer modal
   - "Step into a world of timeless beauty" visiting callout
   - "Stay Connected" newsletter capture & rich 4-column footer
2. **Artwork Gallery (`/artworks`)**
   - Category filtering (All, Paintings, Sculptures, Mixed Media, Contemporary)
   - Real-time sort dropdown (Featured, Latest, Title A-Z)
   - Rich Artwork Cards with quick view and acquisition enquiry actions
3. **Artwork Detail Page (`/artworks/[slug]`)**
   - High-resolution artwork display
   - Certificate of Authenticity badge and white-glove shipping notice
   - Medium, dimensions, year, provenance, acquisition status
   - Interactive modal enquiry form
   - Related/Complementary works carousel
4. **About Us (`/about`)**
   - "Our Story: A gallery born from a love for art"
   - "Our Vision: To make art accessible to all"
   - "Our Mission: To nurture creativity and culture"
   - Key Achievement Metrics Bar (10+ Years, 500+ Artworks, 50+ Artists, 100K+ Visitors)
   - "Our Community" with private viewing invitation
5. **Our Artists Directory (`/artists`) & Profile (`/artists/[slug]`)**
   - Dedicated profiles for featured artists (including Aarushi Mehta, Rohan Kapoor, Nisha Verma)
   - Biographies, education, art style tags, notable exhibitions
   - Selected works by each artist
   - Editorial pull quote banner ("Art, for me, is a way of feeling...")
6. **Events & Exhibitions (`/exhibitions`)**
   - Now Exhibiting spotlight ("Fragments of Joy")
   - Upcoming season exhibitions ("Threads of Time")
   - Past exhibitions archive
7. **Digital Catalogue (`/catalogue`)**
   - "The Gallery Collection 2025" downloadable catalogue PDF
   - Selected plates & curatorial essay quote banner
8. **Editorial Journal & Blog (`/blog` & `/blog/[slug]`)**
   - Responsive 3-column feed matching the exact editorial layout mockup
   - Categories: `ART & CULTURE`, `EXHIBITIONS`, `ART HISTORY`
   - Single post reader with formatted article text, pull quotes, and related articles
9. **Contact Us (`/contact`)**
   - Physical gallery address (123 Art Avenue, New Delhi)
   - Opening hours (10 AM – 7 PM Tue–Sun)
   - Direct interactive "Send a Message" inquiry form
10. **Privacy Policy (`/privacy-policy`)**
    - Accordion legal sections: 01 Our Commitment, 02 Information We Collect, 03 How We Use Your Information, 04 Data Protection, 05 Your Rights

---

## ⚡ Integrated CMS (Content Management System)

Access the CMS portal at **`/admin`** (or via the **CMS** pill button in the top navigation header):

- **`/admin`** — Dashboard overview with active counts of Artworks, Artists, Exhibitions, Articles, and Inquiries.
- **`/admin/artworks`** — Inventory manager: Add, edit, delete, mark as featured, change acquisition status (available, on exhibition, sold).
- **`/admin/artists`** — Artist roster: Add/edit artist statements, education, and studio imagery.
- **`/admin/exhibitions`** — Curatorial calendar: Schedule current, upcoming, and past exhibitions.
- **`/admin/blogs`** — Journal publisher: Write essays and articles with category tags and publishing status.
- **`/admin/inquiries`** — Lead manager: View collector messages, acquisition requests, and email replies.
- **`/admin/subscribers`** — Mailing list manager with one-click **Export to CSV**.
- **`/admin/settings`** — Update gallery name, tagline, address, phone, opening hours, and metrics stats.

---

## 🔌 Supabase Integration (Dual-Mode Architecture)

The system features an automatic dual-driver:
1. **Immediate Demo Mode**: Fully pre-populated with all mockup data out-of-the-box (no setup required).
2. **Supabase Live Database Mode**: Seamlessly switches to production Supabase when credentials are provided in `.env.local`.

### How to Connect Supabase:
1. Create a project at [supabase.com](https://supabase.com).
2. Navigate to **SQL Editor** in your Supabase dashboard and run the entire script in [supabase_schema.sql](file:///d:/Projects/theartedit/supabase_schema.sql).
3. Copy your project credentials into `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Restart the development server. All public pages and the CMS are now synchronized with your live Supabase database!

---

## 🚀 Getting Started

### Run Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the gallery website.
Open [http://localhost:3000/admin](http://localhost:3000/admin) to manage content.

### Production Build:
```bash
npm run build
npm run start
```
