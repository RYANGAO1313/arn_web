# ARN Group Website Redesign — Design Spec

**Date:** 2026-05-17
**Project:** www.china-arn.com Redesign
**Type:** Full redesign, modern JS framework, bilingual-ready

---

## 1. Concept & Vision

A modern, professional corporate website for Anhui ARN Group — a 60-year-old automotive parts manufacturing conglomerate with 15 joint ventures and 10+ subsidiaries. The site communicates **innovation + clean engineering** through a steel blue and red color palette, precise typography, and minimal motion. It serves B2B customers evaluating the company as a supplier, investors researching financials, and job seekers — all while preserving every piece of content from the original site.

---

## 2. Design Language

### Aesthetic Direction
"German-style industrial precision meets modern corporate polish." Clean, trustworthy, technical — not warm or folksy. Think Bosch, Volkswagen Corporate, Continental Automotive sites.

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Primary Red | `#C41E3A` | Logo accent, primary CTAs, key highlights |
| Steel Blue | `#3B6B9B` | Navigation, links, secondary accents, card borders |
| Dark Navy | `#1a1a2e` | Hero backgrounds, footer, headers |
| White | `#FFFFFF` | Primary backgrounds, card fills |
| Light Gray | `#F5F7FA` | Section backgrounds, alternate rows |
| Text Dark | `#1a1a2e` | Headlines, primary text |
| Text Muted | `#666666` | Body text, descriptions |

### Typography
- **Font family:** Geometric sans-serif, Chinese-optimized (e.g., "Noto Sans SC" with system fallbacks)
- **H1 (page titles):** 28px, 700 weight
- **H2 (section titles):** 18px, 600 weight
- **H3 (card titles):** 15px, 600 weight
- **Body:** 15px, 400 weight
- **Caption/Links:** 12px

### Spatial System
- Base unit: 8px
- Content max-width: 1200px (centered)
- Section padding: 48px vertical, 60px horizontal (desktop)
- Card gap: 24px
- Component border-radius: 8px (cards), 6px (buttons)

### Motion Philosophy
Minimal — only necessary transitions. No decorative animation.
- Button hover: opacity 0.8, 150ms ease
- Page navigation: smooth scroll
- Card hover: subtle box-shadow elevation, 200ms
- No scroll-driven animations, no parallax, no entrance effects

### Visual Assets
- **Photography style:** Factory interiors, product close-ups, clean industrial imagery. Not stock-photo generic.
- **Icon style:** Outlined, 1.5px stroke, geometric style
- **Decorative elements:** Minimal — thin separator lines, subtle gradients on dark sections only

---

## 3. Layout & Structure

### Site Architecture
```
/ (Homepage)
├── /about (集团简介)
│   ├── /about/history (集团历史)
│   ├── /about/leadership (董事长致辞)
│   ├── /about/honors (资质荣誉)
│   └── /about/social-responsibility (社会责任报告)
├── /news (新闻资讯)
│   ├── /news/company (集团新闻)
│   └── /news/public-welfare (公益活动)
├── /investor (投资者关系)
│   ├── /investor/reports (财务报告)
│   └── /investor/announcements (公司公告)
├── /business (集团业务)
│   ├── /business/products (产品中心)
│   │   └── /business/products/[company-slug] (各子公司产品页)
│   └── /business/subsidiaries (关联公司)
├── /careers (人才招聘) — external link to zhiye.com
└── /contact (联系我们)
```

### Homepage Structure
1. **Navigation bar** — Logo left, 6 nav items, language switcher (Chinese only for now), contact CTA
2. **Hero section** — Dark navy background with company tagline, product image placeholder (right side), red accent tagline
3. **Dual CTA band** — "集团业务" card + "集团简介" card side by side
4. **News section** — 3-column card grid (集团新闻 | 图片新闻 | 关联公司动态)
5. **Certifications preview** — Top 4-5 prestige certs in a row + "查看全部" link
6. **Footer** — 4-column links + subsidiary row + copyright

### Responsive Strategy
Fully responsive (not mobile-first, desktop-primary). Breakpoints:
- Desktop: 1200px+ (full layout)
- Tablet: 768-1199px (2-column grids, hamburger menu)
- Mobile: <768px (single column, stacked content)

### Navigation Design
Horizontal top nav with dropdown on hover for sections with sub-items (集团业务 drop-down shows 产品中心 + 关联公司). Navigation items: 网站首页, 集团简介, 新闻资讯, 投资者关系, 集团业务, 联系我们. Mobile: hamburger menu with slide-in drawer.

---

## 4. Features & Interactions

### Core Features

**Navigation**
- 6 top-level nav items
- 集团业务 has a dropdown showing: 产品中心, 关联公司
- Active state: red underline or color change
- Mobile: hamburger icon → full-screen overlay menu

**Product Cards (集团业务)**
- Each product category: card with image placeholder, company name, brief description, "MORE →" link
- Hover: subtle elevation shadow
- Click: navigate to product detail page

**Subsidiary Pages (关联公司)**
- Cards grid layout: company name + brief description + link
- Each card links to a detail page with: company intro, product list, downloadable brochures (PDF placeholders)

**News Section**
- Category tabs: 集团新闻 | 公益活动
- Each tab shows filtered list
- List items: date + title + excerpt
- Image news: separate layout with large featured image

**Investor Relations**
- Dedicated section with sub-pages: 财务报告, 公司公告
- Document download links (PDFs)
- Structured for future financial data integration

**Contact Page**
- Full contact form: Name, Company, Phone, Email, Inquiry Type (dropdown), Message
- Multiple contact channels: phone, address, WeChat QR placeholder
- Google Maps embed placeholder for Anqing HQ

**Certifications (资质荣誉)**
- Full page with all ~16 certifications
- Grid layout with cert name + image
- Each cert links to detail page with full description

**Online Service**
- WeChat QR code placeholder in footer/sidebar
- Replaces old QQ widget

### Interaction Details
- **Button hover:** opacity 0.8, color shift
- **Card hover:** box-shadow elevation (0 4px 12px rgba(0,0,0,0.1))
- **Form submission:** validation → success message (no actual backend in scope)
- **Language switcher:** placeholder for future English version (shows "English" but non-functional for now)
- **External links:** 人才招聘 opens in new tab (zhiye.com), subsidiary links open in new tab

### Edge Cases
- **Empty news:** show placeholder "暂无新闻"
- **Missing product images:** show placeholder gray box with product name
- **Long text:** truncate with ellipsis on cards, full text on detail pages
- **Mobile nav:** hamburger icon on tablet/mobile, close button in overlay

---

## 5. Component Inventory

### Navigation Bar
- **Default:** Dark navy background (#1a1a2e), white text, red ARN logo text on left
- **Scroll:** (not sticky — no scroll behavior change for simplicity)
- **Active link:** Red color (#C41E3A)
- **Dropdown:** Steel blue background, white text, appears on hover

### Hero Section
- **Background:** Dark navy (#1a1a2e) full-width
- **Left side:** Tagline (red accent), H1 headline (white), subtitle (muted white)
- **Right side:** Product image placeholder (320x220px, steel blue tinted)
- **CTA buttons:** Red for primary action, outlined white for secondary

### Cards (Product / News / Certifications)
- **Default:** White background, 1px border (#e2e8f0), 12px border-radius, 16px padding
- **Hover:** box-shadow elevation
- **Image area:** Gray placeholder (#f5f7fa) when no image
- **Typography:** H3 title 15px, body 13px, caption 12px muted

### Buttons
- **Primary:** Red background (#C41E3A), white text, 6px radius, 10px 20px padding
- **Secondary:** Steel blue background (#3B6B9B), white text, same sizing
- **Ghost/outline:** Transparent bg, colored border, colored text

### Form Fields
- **Input:** White bg, 1px border (#e2e8f0), 8px padding, 6px radius
- **Focus:** Steel blue border (#3B6B9B), subtle box-shadow
- **Error:** Red border, red error text below
- **Label:** 13px, muted color, above input

### Footer
- **Background:** Dark navy (#1a1a2e)
- **Columns:** 4 columns — Company, Business, News, Contact
- **Links:** Muted white (#a0aec0), hover to white
- **Bottom row:** Copyright + ICP备案, separated by 1px border (#2d3748)

### Tab Component (News)
- **Inactive tab:** Muted text, no border
- **Active tab:** Primary color text, bottom border in red
- **Tab content:** Below tabs, 24px top padding

### Contact Form
- **Fields:** Name*, Company*, Phone, Email*, Inquiry Type* (dropdown), Message*
- **Submit button:** Primary red, full-width on mobile
- **Success state:** Green checkmark + "提交成功，我们会尽快联系您"
- **Required fields:** Red asterisk

---

## 6. Technical Approach

### Framework & Stack
- **Frontend:** Next.js (App Router, SSR)
- **Styling:** CSS Modules (scoped, maintainable)
- **Language:** TypeScript
- **Deployment target:** Static/SSG for performance (can be deployed to Vercel, Netlify, or self-hosted)
- **CMS:** Headless — content stored in local JSON files or MDX pages (no PHP backend)

### i18n Architecture
- Structure routes for `/zh/` and `/en/` prefixes from day one
- Current phase: Chinese only, English placeholder structure
- Next.js built-in i18n support for future expansion

### Content Structure
```
/content
  /zh
    /home.json
    /about/
    /news/
    /business/
    /investor/
    /contact.json
  /en  (placeholder structure, not populated)
```

### Key Pages
1. **Homepage** — Hero, dual CTA, news cards, certs preview, footer
2. **集团简介** — Company overview, history timeline, leadership, honors, social responsibility
3. **新闻资讯** — Tabbed: 集团新闻 | 公益活动, image news section
4. **投资者关系** — Financial reports (PDF downloads), announcements, investor contact
5. **集团业务** — Product categories (ATP, ATG, AAT, AHM, ASP), each with detail page
6. **关联公司** — Cards grid of all 10+ subsidiaries
7. **联系我们** — Contact form, WeChat QR placeholder, map, company addresses

### Performance Targets
- Lighthouse score: 90+ on performance
- First contentful paint: <1.5s
- Lazy load images (product images, news thumbnails)
- Static generation for all pages (no runtime server needed)

### Accessibility
- WCAG 2.1 AA compliance
- Semantic HTML (nav, main, article, section)
- Alt text for all images
- Keyboard navigable
- Color contrast compliant (red on white passes for large text)

### Assets Required
- Product images placeholder (can use gray boxes initially)
- Company logo (SVG)
- Certification images (~16 images)
- WeChat QR placeholder (placeholder image)
- Favicon

---

## Scope Boundaries

**In scope:**
- All existing content preserved and reorganized into new structure
- Bilingual-ready architecture (Chinese only for now)
- Mobile responsive
- Product detail pages for all subsidiary companies
- News section with tabbed categories
- Investor relations document downloads
- Contact form (frontend only)
- WeChat QR placeholder

**Out of scope (Phase 1):**
- Actual backend / form processing (can be stubbed)
- Real English translations
- Actual WeChat QR (placeholder only)
- E-commerce / product ordering
- CMS admin interface
- Live chat integration
- PDF generation for financial reports

---

*This spec will be used to generate the implementation plan. All decisions reflected here were confirmed with the client during the design brainstorming session.*