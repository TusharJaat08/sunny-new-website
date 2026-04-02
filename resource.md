# The Creative Muggle — Website Design & Content Resource Guide

> **Source:** [thecreativemuggle.com](https://www.thecreativemuggle.com/)
> **Tagline:** *"Helping you turn your love for books into a lifestyle."*
> **Type:** Bookish Lifestyle Blog — Featured on Yahoo, Readers Digest, BooveUK, Reedsy's Best Book Review Blog 2025

---

## 1. Design Theme & Aesthetic

| Property | Value |
|---|---|
| **Overall Vibe** | Warm, cozy, bookish lifestyle — feminine, inviting, clean |
| **Theme Framework** | Blocksy (WordPress) |
| **Mode** | Light mode (warm off-white base) |
| **Style Keywords** | Minimalist, warm, editorial, lifestyle-blog, book-friendly |

---

## 2. Color Palette

### Primary Colors

| Color Name | Hex Code | Usage |
|---|---|---|
| **Off-White Background** | `#FFF9F5` | Main page background |
| **Light Peach** | `#FFEBDC` | Hero section, card borders, button backgrounds, accent fills |
| **Pure White** | `#FFFFFF` | Header, footer, card backgrounds |
| **Rose / Accent Pink** | `#DA627D` | Links, accent highlights, hover states |
| **Dark Text** | `#121212` | Primary text (headings, body) |

### Secondary / Neutral Colors

| Color Name | Hex Code | Usage |
|---|---|---|
| **Light Blue-Grey** | `#E1E8ED` | Subtle borders, dividers |
| **Pale Grey** | `#F2F5F7` | Low-contrast backgrounds |
| **Near-White** | `#FAFBFC` | Secondary panel backgrounds |

### Suggested Gradient

```css
/* Warm peach gradient for hero/banner sections */
background: linear-gradient(135deg, #FFF9F5 0%, #FFEBDC 100%);
```

---

## 3. Typography

### Font Families

| Font | Source | Usage |
|---|---|---|
| **Albert Sans** | Google Fonts | Primary — headings, body text, site title, navigation |
| **Open Sans** | Google Fonts | Secondary — specific UI elements, fallback |

### Font Import

```css
@import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600;700&family=Open+Sans:wght@300;400;600;700&display=swap');
```

### Typography Scale

| Element | Font | Size | Weight | Style |
|---|---|---|---|---|
| **h1** | Albert Sans | 36px | 700 (Bold) | Normal |
| **h2 – h6** | Albert Sans | 27px | 700 (Bold) | Normal |
| **Site Title** | Albert Sans | 27px | 700 (Bold) | Normal |
| **Navigation** | Albert Sans | 18px | 400 (Regular) | Uppercase |
| **Body Text** | Albert Sans | 16px | 400 (Regular) | Normal |
| **Small / Meta** | Albert Sans | 14px | 400 | Normal |

### Line Height

- **Headings:** `1.6`
- **Body Text:** `1.7`

---

## 4. Layout & Spacing

### Containers

| Property | Value |
|---|---|
| **Max Width (Standard)** | `1400px` |
| **Max Width (Narrow/Content)** | `750px` |
| **Standard Spacing Unit** | `27px` |

### Header

| Property | Value |
|---|---|
| **Style** | Multi-row, non-sticky |
| **Logo Row Height** | `180px` |
| **Nav Row Height** | `80px` |
| **Background** | White (`#FFFFFF`) |
| **Nav Style** | Uppercase text with small icons (book, headphones, gift) |

### Cards (Blog Posts)

```css
.card {
  background: #FFFFFF;
  border: 2px solid #FFEBDC;
  border-radius: 9px;
  box-shadow: 0px 4.5px 9px -4.5px rgba(18, 18, 18, 0.09);
  gap: 27px;
}

.card img {
  border-radius: 7px;
}
```

### Grid Layout

| Property | Value |
|---|---|
| **Blog Grid** | 2-column grid |
| **Grid Gap** | `27px` |
| **Cards per row** | 2 (desktop), 1 (mobile) |

### Buttons

```css
.button {
  background: #FFEBDC;
  color: #121212;
  border-radius: 5px;
  font-family: 'Albert Sans', sans-serif;
  font-weight: 600;
  text-transform: uppercase;
  padding: 12px 24px;
  transition: all 0.3s ease;
}

.button:hover {
  background: #DA627D;
  color: #FFFFFF;
}
```

---

## 5. Navigation Structure

### Main Menu Categories

```
├── BOOKS
│   ├── Authors
│   ├── Book Club
│   ├── Book Lists
│   ├── Book Reviews
│   ├── Harry Potter
│   ├── Reading Challenges
│   ├── Reading Tips
│   └── Quotes
├── AUDIOBOOKS
│   ├── Fiction
│   └── Non-Fiction
├── GIFT GUIDE
│   ├── Book Lover Gifts
│   └── Holiday Gifts
├── LIFE & ROUTINE
├── TRAVEL
├── RESOURCES
├── SHOP (External → Etsy)
└── SUBSCRIBE
```

---

## 6. Page Content Sections

### Homepage Sections (in order)

1. **Hero Section** — Full-width peach background (`#FFEBDC`) with large tagline quote and imagery
2. **Best Book Club Posts** — 2-column card grid (4 featured posts)
3. **Book Reviews** — Mixed layout with featured review cards
4. **Free Resources** — CTA section linking to the bookworm printable kit
5. **Booklists** — 2-column grid of curated book list posts (6 featured)
6. **Visit Our Shop** — CTA section linking to Etsy store
7. **Footer** — Social links, copyright, legal pages

### Resources Page Content

| Resource | Description | Link |
|---|---|---|
| **Bookworm Kit** | Free 12-page book journal printable (reading tracker, lists, challenges, coloring pages) | [Download PDF](https://www.thecreativemuggle.com/wp-content/uploads/2024/02/Bookworm-review-bundle.pdf) |
| **Blinkist** | App for 15-20 min nonfiction book summaries (3000+ books). Read or listen. | [blinkist.o6eiov.net](https://blinkist.o6eiov.net/0NyjO) |
| **Audible** | Audiobooks platform — free trial with 2 originals + 1 audiobook | [Amazon Audible](https://www.amazon.com/gp/product/B07QPPWMQC) |
| **Scribd** | Unlimited audio & ebooks for $9.99/mo — 60-day free trial | [scribd.com](https://www.scribd.com/g/8gzdb8) |
| **Bookshop** | Support local bookstores — curated book recommendations | [bookshop.org](https://bookshop.org/shop/yourbosomfriend) |

---

## 7. Featured Blog Posts (Sample Content)

### Book Club Posts
- 8 Feel Good Book Club Books That Are Easy to Discuss
- 7 Underrated Book Club Books You Probably Haven't Read Yet
- 5 Reese Witherspoon Book Club Pick For Summer
- 31 Fun and Creative Spring Book Club Ideas (Plus 5 Spring Easy Book Club Snacks)

### Book Reviews
- What Lies Between Us by John Marrs
- Remarkably Bright Creatures by Shelby Van Pelt
- The Christmas Bookshop by Jenny Colgan
- Happy Place by Emily Henry
- Tom Lake by Ann Patchett

### Book Lists
- 27 Unforgettable Historical Fictions for 2026
- 29 Books to Add to Your 2026 TBR Right Now
- 15 Best Picks From Reese Witherspoon's Book Club
- 17 Insanely Good Books That Will Leave You with the Best Book Hangover

---

## 8. Social Media & External Links

| Platform | URL |
|---|---|
| **Facebook** | [facebook.com/thecreativemuggleblog](https://www.facebook.com/thecreativemuggleblog) |
| **TikTok** | [tiktok.com/@creative_muggle](https://www.tiktok.com/@creative_muggle) |
| **Instagram** | [instagram.com/the_creative_muggle_](https://www.instagram.com/the_creative_muggle_/) |
| **Etsy Shop** | [etsy.com/shop/TheCreativeMuggle](https://www.etsy.com/shop/TheCreativeMuggle) |
| **Bookshop.org** | [bookshop.org/shop/yourbosomfriend](https://bookshop.org/shop/yourbosomfriend) |

---

## 9. Footer Content

- **Copyright:** © Copyright 2026 The Creative Muggle
- **Links:** About, Contact, Disclaimer, Privacy Policy
- **Social Icons:** Facebook, TikTok, Instagram

---

## 10. Quick-Start CSS Variables

```css
:root {
  /* Colors */
  --color-bg-primary: #FFF9F5;
  --color-bg-white: #FFFFFF;
  --color-accent-peach: #FFEBDC;
  --color-accent-rose: #DA627D;
  --color-text-primary: #121212;
  --color-border-light: #E1E8ED;
  --color-bg-subtle: #F2F5F7;
  --color-bg-near-white: #FAFBFC;

  /* Typography */
  --font-primary: 'Albert Sans', sans-serif;
  --font-secondary: 'Open Sans', sans-serif;
  --font-size-h1: 36px;
  --font-size-h2: 27px;
  --font-size-nav: 18px;
  --font-size-body: 16px;
  --font-size-small: 14px;
  --font-weight-bold: 700;
  --font-weight-regular: 400;
  --line-height-heading: 1.6;
  --line-height-body: 1.7;

  /* Layout */
  --container-max: 1400px;
  --container-narrow: 750px;
  --spacing-unit: 27px;
  --header-logo-height: 180px;
  --header-nav-height: 80px;

  /* Cards */
  --card-radius: 9px;
  --card-img-radius: 7px;
  --card-border: 2px solid var(--color-accent-peach);
  --card-shadow: 0px 4.5px 9px -4.5px rgba(18, 18, 18, 0.09);

  /* Buttons */
  --btn-radius: 5px;
}
```

---

## 11. Homepage Screenshots

![Homepage top section](homepage_design_1775143637077.png)

![Homepage scrolled](homepage_scrolled_1_1775144826691.png)
