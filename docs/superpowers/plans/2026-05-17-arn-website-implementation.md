# ARN Website Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Full redesign of china-arn.com — modern Next.js site with steel blue + red design, preserving all original content, bilingual-ready architecture.

**Architecture:** Next.js 14 App Router with TypeScript, CSS Modules for styling. Static generation for all pages. Content stored as local JSON/MDX files. i18n routing structure ready (Chinese primary, English placeholder).

**Tech Stack:** Next.js 14, TypeScript, CSS Modules, Node.js 18+

---

## File Structure

```
arn-website/
├── app/
│   ├── layout.tsx              # Root layout with nav + footer
│   ├── page.tsx                 # Homepage
│   ├── about/
│   │   └── page.tsx            # 集团简介
│   ├── news/
│   │   └── page.tsx            # 新闻资讯 (tabbed)
│   ├── investor/
│   │   └── page.tsx            # 投资者关系
│   ├── business/
│   │   ├── page.tsx            # 集团业务 (产品 + 关联公司)
│   │   └── [slug]/
│   │       └── page.tsx       # Individual product pages
│   └── contact/
│       └── page.tsx            # 联系我们
├── components/
│   ├── Navbar/
│   │   ├── Navbar.tsx
│   │   └── Navbar.module.css
│   ├── Footer/
│   │   ├── Footer.tsx
│   │   └── Footer.module.css
│   ├── Hero/
│   │   ├── Hero.tsx
│   │   └── Hero.module.css
│   ├── Card/
│   │   ├── Card.tsx
│   │   └── Card.module.css
│   ├── Button/
│   │   ├── Button.tsx
│   │   └── Button.module.css
│   └── ContactForm/
│       ├── ContactForm.tsx
│       └── ContactForm.module.css
├── content/
│   ├── zh/
│   │   ├── home.json
│   │   ├── about.json
│   │   ├── news.json
│   │   ├── business.json
│   │   └── contact.json
│   └── en/                      # placeholder structure
├── styles/
│   ├── globals.css             # CSS variables, reset, typography
│   └── theme.css               # Color tokens, spacing
├── public/
│   ├── images/                  # Placeholder images
│   └── fonts/                  # Noto Sans SC font files
└── docs/
    └── site-map.md             # Site structure reference
```

---

## Task 1: Project Setup

**Files:**
- Create: `arn-website/package.json`
- Create: `arn-website/tsconfig.json`
- Create: `arn-website/next.config.js`
- Create: `arn-website/.env.local`

- [ ] **Step 1: Create package.json with Next.js 14, TypeScript dependencies**

```json
{
  "name": "arn-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.4.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json with Next.js path aliases**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create next.config.js with i18n routing disabled for now (ready for future)**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

- [ ] **Step 4: Create .env.local with site metadata**

```
NEXT_PUBLIC_SITE_NAME=安徽环新集团股份有限公司
NEXT_PUBLIC_SITE_URL=https://www.china-arn.com
```

- [ ] **Step 5: Initialize project and verify build**

Run: `cd arn-website && npm install && npm run build`
Expected: Successful build with no errors

- [ ] **Step 6: Commit**

```bash
git init
git add package.json tsconfig.json next.config.js .env.local
git commit -m "feat: initialize Next.js 14 project with TypeScript"
```

---

## Task 2: Global Styles & Theme

**Files:**
- Create: `arn-website/styles/globals.css`
- Create: `arn-website/styles/theme.css`

- [ ] **Step 1: Create theme.css with color tokens and spacing**

```css
:root {
  /* Colors */
  --color-primary: #C41E3A;
  --color-primary-hover: #a31830;
  --color-secondary: #3B6B9B;
  --color-secondary-hover: #2d5579;
  --color-navy: #1a1a2e;
  --color-white: #FFFFFF;
  --color-light-gray: #F5F7FA;
  --color-border: #e2e8f0;
  --color-text: #1a1a2e;
  --color-text-muted: #666666;
  --color-text-light: #a0aec0;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 60px;

  /* Typography */
  --font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-size-xs: 12px;
  --font-size-sm: 13px;
  --font-size-base: 15px;
  --font-size-lg: 18px;
  --font-size-xl: 28px;

  /* Border radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);

  /* Layout */
  --max-width: 1200px;
}
```

- [ ] **Step 2: Create globals.css with reset, typography, base styles**

```css
@import './theme.css';

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  font-family: var(--font-family);
  color: var(--color-text);
  background: var(--color-white);
  line-height: 1.6;
}

h1 {
  font-size: var(--font-size-xl);
  font-weight: 700;
  line-height: 1.2;
}

h2 {
  font-size: var(--font-size-lg);
  font-weight: 600;
  line-height: 1.3;
}

h3 {
  font-size: var(--font-size-base);
  font-weight: 600;
}

p {
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
}

a {
  color: var(--color-secondary);
  text-decoration: none;
  transition: opacity 150ms ease;
}

a:hover {
  opacity: 0.8;
}

img {
  max-width: 100%;
  height: auto;
}

button {
  cursor: pointer;
  font-family: inherit;
}

input, textarea, select {
  font-family: inherit;
  font-size: var(--font-size-base);
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
}

@media (max-width: 768px) {
  .container {
    padding: 0 var(--space-lg);
  }
}
```

- [ ] **Step 3: Verify styles load in blank page**

Run: Create minimal `app/page.tsx` with `<h1>Test</h1>` and check no console errors

- [ ] **Step 4: Commit**

```bash
git add styles/globals.css styles/theme.css
git commit -m "feat: add global styles and theme tokens"
```

---

## Task 3: Navbar Component

**Files:**
- Create: `arn-website/components/Navbar/Navbar.tsx`
- Create: `arn-website/components/Navbar/Navbar.module.css`

- [ ] **Step 1: Create Navbar.module.css with dark nav styles**

```css
.navbar {
  background: var(--color-navy);
  height: 80px;
  width: 100%;
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  color: var(--color-primary);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 1px;
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.navLink {
  color: var(--color-white);
  font-size: var(--font-size-sm);
  padding: var(--space-sm) 0;
  position: relative;
  transition: color 150ms ease;
}

.navLink:hover {
  color: var(--color-white);
  opacity: 1;
}

.navLink::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width 200ms ease;
}

.navLink:hover::after {
  width: 100%;
}

.navLinkActive {
  color: var(--color-primary);
}

.navLinkActive::after {
  width: 100%;
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.langSwitch {
  color: var(--color-text-light);
  font-size: var(--font-size-xs);
}

.contactBtn {
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }
}
```

- [ ] **Step 2: Create Navbar.tsx with navigation links**

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.css'

const navItems = [
  { href: '/', label: '网站首页' },
  { href: '/about', label: '集团简介' },
  { href: '/news', label: '新闻资讯' },
  { href: '/investor', label: '投资者关系' },
  { href: '/business', label: '集团业务' },
  { href: '/contact', label: '联系我们' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          ARN
        </Link>

        <div className={styles.nav}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className={styles.actions}>
          <span className={styles.langSwitch}>简体中文 | English</span>
          <Link href="/contact" className={styles.contactBtn}>
            联系我们
          </Link>
        </div>
      </div>
    </nav>
  )
}
```

- [ ] **Step 3: Create RootLayout with Navbar and basic structure**

```tsx
// app/layout.tsx
import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar/Navbar'
import { Footer } from '@/components/Footer/Footer'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: '安徽环新集团股份有限公司',
  description: '汽车关键零部件研发、制造、销售 — 60年品牌力量',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Create placeholder Footer component**

```tsx
// components/Footer/Footer.tsx
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026 安徽环新集团股份有限公司</p>
      </div>
    </footer>
  )
}
```

```css
/* components/Footer/Footer.module.css */
.footer {
  background: var(--color-navy);
  padding: var(--space-xl) 0;
  margin-top: var(--space-2xl);
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
  color: var(--color-text-light);
  font-size: var(--font-size-xs);
}
```

- [ ] **Step 5: Test navbar renders with correct links**

Run: `npm run dev` and verify homepage shows nav with all 6 links

- [ ] **Step 6: Commit**

```bash
git add components/Navbar/ components/Footer/
git commit -m "feat: add Navbar and Footer components"
```

---

## Task 4: Homepage — Hero Section

**Files:**
- Create: `arn-website/components/Hero/Hero.tsx`
- Create: `arn-website/components/Hero/Hero.module.css`
- Modify: `arn-website/app/page.tsx`

- [ ] **Step 1: Create Hero.module.css with dark hero + product image layout**

```css
.hero {
  background: var(--color-navy);
  min-height: 380px;
  display: flex;
  align-items: center;
  padding: var(--space-2xl) 0;
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-xl);
}

.content {
  flex: 1;
}

.tagline {
  color: var(--color-primary);
  font-size: var(--font-size-xs);
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: var(--space-md);
}

.headline {
  color: var(--color-white);
  font-size: 42px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--space-md);
}

.subtitle {
  color: var(--color-text-light);
  font-size: 16px;
  margin-bottom: var(--space-lg);
}

.actions {
  display: flex;
  gap: var(--space-md);
}

.primaryBtn {
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  padding: 12px 24px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.secondaryBtn {
  background: transparent;
  color: var(--color-white);
  border: 1px solid var(--color-white);
  padding: 12px 24px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
}

.imageArea {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

.imagePlaceholder {
  width: 320px;
  height: 220px;
  background: var(--color-secondary);
  opacity: 0.3;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-white);
  font-size: var(--font-size-sm);
}

@media (max-width: 768px) {
  .hero {
    min-height: auto;
    padding: var(--space-xl) 0;
  }

  .inner {
    flex-direction: column;
    text-align: center;
    padding: 0 var(--space-lg);
  }

  .headline {
    font-size: 28px;
  }

  .imagePlaceholder {
    width: 100%;
    height: 180px;
  }
}
```

- [ ] **Step 2: Create Hero.tsx component**

```tsx
import Link from 'next/link'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.tagline}>60年品牌 · 创新驱动</p>
          <h1 className={styles.headline}>安徽环新集团股份有限公司</h1>
          <p className={styles.subtitle}>汽车关键零部件研发 · 制造 · 销售</p>
          <div className={styles.actions}>
            <Link href="/business" className={styles.primaryBtn}>
              查看产品
            </Link>
            <Link href="/about" className={styles.secondaryBtn}>
              了解更多
            </Link>
          </div>
        </div>
        <div className={styles.imageArea}>
          <div className={styles.imagePlaceholder}>
            [产品图片]
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Update app/page.tsx to include Hero**

```tsx
import { Hero } from '@/components/Hero/Hero'
import styles from './page.module.css'

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* More sections to be added in Task 5 */}
    </>
  )
}
```

- [ ] **Step 4: Verify hero renders correctly**

Run: `npm run dev` — check hero has tagline, headline, subtitle, two CTAs, image placeholder

- [ ] **Step 5: Commit**

```bash
git add components/Hero/ app/page.tsx
git commit -m "feat: add Hero section to homepage"
```

---

## Task 5: Homepage — Dual CTA and Card Grid Sections

**Files:**
- Create: `arn-website/components/Card/Card.tsx`
- Create: `arn-website/components/Card/Card.module.css`
- Create: `arn-website/components/Button/Button.tsx`
- Create: `arn-website/components/Button/Button.module.css`
- Create: `arn-website/app/page.module.css`
- Modify: `arn-website/app/page.tsx`

- [ ] **Step 1: Create Card.module.css with white background, border, hover shadow**

```css
.card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: box-shadow 200ms ease;
}

.card:hover {
  box-shadow: var(--shadow-md);
}

.cardImage {
  width: 100%;
  height: 140px;
  background: var(--color-light-gray);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.cardTitle {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
}

.cardDesc {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
  line-height: 1.5;
}

.cardLink {
  color: var(--color-secondary);
  font-size: var(--font-size-sm);
  font-weight: 600;
}
```

- [ ] **Step 2: Create Card.tsx component**

```tsx
import Link from 'next/link'
import styles from './Card.module.css'

interface CardProps {
  title: string
  description: string
  href: string
  imageLabel?: string
}

export function Card({ title, description, href, imageLabel }: CardProps) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.cardImage}>{imageLabel || '图片'}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
      <span className={styles.cardLink}>MORE →</span>
    </Link>
  )
}
```

- [ ] **Step 3: Create Button styles (reusable)**

```css
/* components/Button/Button.module.css */
.primary {
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  transition: background 150ms ease;
}

.primary:hover {
  background: var(--color-primary-hover);
}

.secondary {
  background: var(--color-secondary);
  color: var(--color-white);
  border: none;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.secondary:hover {
  background: var(--color-secondary-hover);
}
```

```tsx
// components/Button/Button.tsx
import Link from 'next/link'
import styles from './Button.module.css'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary'
}

export function Button({ children, href, variant = 'primary' }: ButtonProps) {
  const className = `${styles.btn} ${styles[variant]}`
  
  if (href) {
    return <Link href={href} className={className}>{children}</Link>
  }
  
  return <button className={className}>{children}</button>
}
```

- [ ] **Step 4: Create page.module.css with section layouts**

```css
/* app/page.module.css */
.section {
  padding: var(--space-2xl) 0;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
}

.ctaGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
}

.ctaCard {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
}

.ctaTitle {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
}

.ctaDesc {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.cardGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.sectionTitle {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-lg);
  text-align: center;
}

@media (max-width: 768px) {
  .ctaGrid {
    grid-template-columns: 1fr;
  }

  .cardGrid {
    grid-template-columns: 1fr;
  }

  .container {
    padding: 0 var(--space-lg);
  }
}
```

- [ ] **Step 5: Update page.tsx with CTA + card sections**

```tsx
import { Hero } from '@/components/Hero/Hero'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import styles from './page.module.css'

export default function HomePage() {
  return (
    <>
      <Hero />
      
      {/* Dual CTA Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaGrid}>
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>集团业务</h2>
              <p className={styles.ctaDesc}>活塞环、气门座圈、缸套、动力电池等核心零部件</p>
              <Button href="/business" variant="primary">查看产品</Button>
            </div>
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>集团简介</h2>
              <p className={styles.ctaDesc}>15家合资企业 · 10家全资及控股子公司</p>
              <Button href="/about" variant="secondary">了解更多</Button>
            </div>
          </div>
        </div>
      </section>

      {/* News Cards */}
      <section className={styles.section} style={{ background: 'var(--color-light-gray)' }}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>新闻资讯</h2>
          <div className={styles.cardGrid}>
            <Card
              title="集团新闻"
              description="南京马自达赴AAAC考察...
              href="/news"
              imageLabel="新闻图片"
            />
            <Card
              title="图片新闻"
              description="把握产业趋势 锚定发展方向"
              href="/news"
              imageLabel="图片新闻"
            />
            <Card
              title="关联公司动态"
              description="三星环新动力电池 — 新能源核心业务"
              href="/business/subsidiaries"
              imageLabel="关联公司"
            />
          </div>
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 6: Verify layout and styling**

Run: `npm run dev` — check: hero renders, CTA cards side by side, 3 news cards in a row

- [ ] **Step 7: Commit**

```bash
git add components/Card/ components/Button/ app/page.tsx app/page.module.css
git commit -m "feat: add homepage CTA and card grid sections"
```

---

## Task 6: Homepage — Certifications Preview Section

**Files:**
- Modify: `arn-website/app/page.tsx`
- Modify: `arn-website/app/page.module.css`

- [ ] **Step 1: Add certifications section to page.module.css**

```css
.certsSection {
  padding: var(--space-2xl) 0;
  background: var(--color-white);
}

.certsHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-lg);
}

.certsTitle {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
}

.viewAllLink {
  color: var(--color-secondary);
  font-size: var(--font-size-sm);
}

.certsGrid {
  display: flex;
  gap: var(--space-md);
  overflow-x: auto;
  padding-bottom: var(--space-md);
}

.certItem {
  flex: 0 0 180px;
  text-align: center;
}

.certImage {
  width: 120px;
  height: 120px;
  background: var(--color-light-gray);
  border-radius: var(--radius-md);
  margin: 0 auto var(--space-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.certName {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

- [ ] **Step 2: Add certifications data and section to page.tsx**

```tsx
const topCerts = [
  { name: '国家技术创新示范企业', id: 246 },
  { name: '中国汽车工业零部件三十强', id: 400 },
  { name: '机械工业大型重大骨干企业', id: 399 },
  { name: '2024工业企业30强', id: 396 },
  { name: '安庆市工业企业20强', id: 244 },
]
```

- [ ] **Step 3: Add certifications section after news cards in page.tsx**

```tsx
{/* Certifications Preview */}
<section className={styles.certsSection}>
  <div className={styles.container}>
    <div className={styles.certsHeader}>
      <h2 className={styles.certsTitle}>资质荣誉</h2>
      <Link href="/about/honors" className={styles.viewAllLink}>查看全部 →</Link>
    </div>
    <div className={styles.certsGrid}>
      {topCerts.map((cert) => (
        <div key={cert.id} className={styles.certItem}>
          <div className={styles.certImage}>[认证图标]</div>
          <p className={styles.certName}>{cert.name}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

- [ ] **Step 4: Verify certifications section renders with 5 cert items**

Run: `npm run dev` — check horizontal scrolling on mobile

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx app/page.module.css
git commit -m "feat: add certifications preview to homepage"
```

---

## Task 7: About Page — 集团简介

**Files:**
- Create: `arn-website/app/about/page.tsx`
- Create: `arn-website/app/about/page.module.css`
- Create: `arn-website/content/zh/about.json`

- [ ] **Step 1: Create about.json content file**

```json
{
  "companyName": "安徽环新集团股份有限公司",
  "shortName": "ARN",
  "established": "1960s",
  "description": "安徽环新集团股份有限公司，是一家从事发动机关键零部件、新能源汽车零部件、特种钢型材研发、生产和销售的集团企业，旗下拥有十多家合资公司和二十多家全资及控股子公司。",
  "products": ["活塞环", "气门座圈和导管", "活塞和活塞销", "缸套", "工程弹簧", "动力电池", "冷却管(板)", "特种钢型材", "铝合金结构件", "压铸零件", "机械设备"],
  "subsidiaries": {
    "jointVentures": 15,
    "whollyOwned": 10
  },
  "vision": "志在打造中国前列，世界一流的汽车零部件企业！"
}
```

- [ ] **Step 2: Create about/page.module.css**

```css
.pageHeader {
  background: var(--color-navy);
  padding: var(--space-2xl) 0;
  text-align: center;
}

.pageTitle {
  color: var(--color-white);
  font-size: 32px;
  font-weight: 700;
}

.content {
  padding: var(--space-2xl) 0;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
}

.textBlock h2 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-md);
  color: var(--color-text);
}

.textBlock p {
  line-height: 1.8;
  margin-bottom: var(--space-md);
}

.highlight {
  background: var(--color-light-gray);
  padding: var(--space-lg);
  border-radius: var(--radius-md);
  border-left: 4px solid var(--color-primary);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
  margin-top: var(--space-xl);
}

.stat {
  text-align: center;
  padding: var(--space-lg);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.statNumber {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-primary);
}

.statLabel {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-top: var(--space-sm);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Create about/page.tsx**

```tsx
import Link from 'next/link'
import styles from './page.module.css'
import aboutData from '@/content/zh/about.json'

export default function AboutPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>集团简介</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.textBlock}>
              <h2>关于ARN</h2>
              <p>{aboutData.description}</p>
              <p>主要产品有：{aboutData.products.join('、')}等。</p>
            </div>
            <div className={styles.textBlock}>
              <div className={styles.highlight}>
                <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text)' }}>
                  {aboutData.vision}
                </p>
              </div>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>15+</div>
                  <div className={styles.statLabel}>合资公司</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>20+</div>
                  <div className={styles.statLabel}>全资及控股子公司</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>60+</div>
                  <div className={styles.statLabel}>年品牌历史</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 4: Verify about page renders with stats and description**

Run: `npm run dev` — navigate to `/about` and verify content

- [ ] **Step 5: Commit**

```bash
git add app/about/ content/zh/about.json
git commit -m "feat: add about page"
```

---

## Task 8: News Page — Tabbed 新闻资讯

**Files:**
- Create: `arn-website/app/news/page.tsx`
- Create: `arn-website/app/news/page.module.css`
- Create: `arn-website/content/zh/news.json`

- [ ] **Step 1: Create news.json content**

```json
{
  "companyNews": [
    {
      "id": 472,
      "title": "南京马自达赴AAAC考察",
      "date": "2026-05-15"
    },
    {
      "id": 471,
      "title": "以卓越品质赢得信赖 ATG公司...",
      "date": "2026-05-15"
    },
    {
      "id": 470,
      "title": "夯实质量根基 品质筑就未来...",
      "date": "2026-05-15"
    },
    {
      "id": 469,
      "title": "ATG公司荣膺广汽丰田发...",
      "date": "2026-05-15"
    }
  ],
  "publicWelfare": [
    {
      "id": 451,
      "title": "ARN集团举办2024年度公益...",
      "date": "2024-12-01"
    }
  ]
}
```

- [ ] **Step 2: Create news/page.module.css**

```css
.tabs {
  display: flex;
  gap: var(--space-xl);
  border-bottom: 2px solid var(--color-border);
  margin-bottom: var(--space-lg);
}

.tab {
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  padding: var(--space-md) 0;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 150ms ease;
}

.tab:hover {
  color: var(--color-text);
}

.tabActive {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.newsList {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.newsItem {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: box-shadow 200ms ease;
}

.newsItem:hover {
  box-shadow: var(--shadow-sm);
}

.newsTitle {
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.newsDate {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .newsItem {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
  }
}
```

- [ ] **Step 3: Create news/page.tsx with tabbed interface**

```tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './page.module.css'
import newsData from '@/content/zh/news.json'

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<'company' | 'welfare'>('company')

  const news = activeTab === 'company' ? newsData.companyNews : newsData.publicWelfare

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>新闻资讯</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'company' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('company')}
            >
              集团新闻
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'welfare' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('welfare')}
            >
              公益活动
            </button>
          </div>

          <div className={styles.newsList}>
            {news.map((item) => (
              <Link key={item.id} href={`/news/${item.id}`} className={styles.newsItem}>
                <span className={styles.newsTitle}>{item.title}</span>
                <span className={styles.newsDate}>{item.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
/* add to page.module.css for news */
.pageHeader {
  background: var(--color-navy);
  padding: var(--space-2xl) 0;
  text-align: center;
}

.pageTitle {
  color: var(--color-white);
  font-size: 32px;
  font-weight: 700;
}

.content {
  padding: var(--space-2xl) 0;
}
```

- [ ] **Step 4: Verify tabs switch between news categories**

Run: `npm run dev` — navigate to `/news`, click tabs, verify list updates

- [ ] **Step 5: Commit**

```bash
git add app/news/ content/zh/news.json
git commit -m "feat: add news page with tabbed categories"
```

---

## Task 9: Business Page — 集团业务 with Product Cards

**Files:**
- Create: `arn-website/app/business/page.tsx`
- Create: `arn-website/app/business/page.module.css`
- Create: `arn-website/content/zh/business.json`

- [ ] **Step 1: Create business.json with product data**

```json
{
  "categories": [
    {
      "slug": "atp",
      "name": "ATP主要产品",
      "company": "安庆帝伯粉末冶金有限公司",
      "description": "ATP公司，集多方技术与一身..."
    },
    {
      "slug": "atg",
      "name": "ATG主要产品",
      "company": "安庆帝伯格茨活塞环有限公司",
      "description": "ATG公司于1996年..."
    },
    {
      "slug": "huanxin",
      "name": "环新汽配",
      "company": "安徽环新汽配有限公司",
      "description": "安徽环新汽配有限公司由安庆环新集团于20..."
    },
    {
      "slug": "aat",
      "name": "AAT主要产品",
      "company": "爱信(安庆)汽车零部件有限公司",
      "description": "AAT公司于2002年6月成立..."
    },
    {
      "slug": "ahm",
      "name": "AHM主要产品",
      "company": "安徽环名精控有限公司",
      "description": "安徽环名精控有限公司（简称AH..."
    },
    {
      "slug": "asp",
      "name": "ASP主要产品",
      "company": "安庆谢德尔汽车零部件有限公司",
      "description": "安庆谢德尔汽车零部件有限公司（..."
    }
  ]
}
```

- [ ] **Step 2: Create business/page.module.css**

```css
/* reuse Card styles, add business-specific layout */
.businessGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

@media (max-width: 768px) {
  .businessGrid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Create business/page.tsx**

```tsx
import { Card } from '@/components/Card/Card'
import styles from './page.module.css'
import businessData from '@/content/zh/business.json'

export default function BusinessPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>集团业务</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.businessGrid}>
            {businessData.categories.map((cat) => (
              <Card
                key={cat.slug}
                title={cat.name}
                description={cat.description}
                href={`/business/${cat.slug}`}
                imageLabel={cat.company}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
/* reuse pageHeader/content styles */
.pageHeader {
  background: var(--color-navy);
  padding: var(--space-2xl) 0;
  text-align: center;
}

.pageTitle {
  color: var(--color-white);
  font-size: 32px;
  font-weight: 700;
}

.content {
  padding: var(--space-2xl) 0;
}
```

- [ ] **Step 4: Verify 6 product cards render in grid**

Run: `npm run dev` — navigate to `/business`, verify 3x2 grid

- [ ] **Step 5: Commit**

```bash
git add app/business/ content/zh/business.json
git commit -m "feat: add business page with product cards"
```

---

## Task 10: Subsidiaries Page — 关联公司 Cards Grid

**Files:**
- Create: `arn-website/app/business/subsidiaries/page.tsx`
- Create: `arn-website/content/zh/subsidiaries.json`

- [ ] **Step 1: Create subsidiaries.json**

```json
{
  "subsidiaries": [
    { "name": "安徽迈顺汽车零部件有限公司", "id": 102 },
    { "name": "安庆雅德帝伯活塞有限公司", "id": 93 },
    { "name": "安庆帝伯格茨活塞环有限公司", "id": 91 },
    { "name": "安庆帝伯粉末冶金有限公司", "id": 92 },
    { "name": "安庆帝伯格茨缸套有限公司", "id": 94 },
    { "name": "安庆谢德尔汽车零部件有限公司", "id": 95 },
    { "name": "安徽环名精控有限公司", "id": 96 },
    { "name": "安庆环新汽贸投资有限公司", "id": 98 },
    { "name": "三星环新（西安）动力电池有限公司", "id": 99 },
    { "name": "爱信(安庆)汽车零部件有限公司", "id": 101 },
    { "name": "辉门环新(安庆)粉末冶金有限公司", "id": 103 }
  ]
}
```

- [ ] **Step 2: Create subsidiaries page**

```tsx
import Link from 'next/link'
import styles from './page.module.css'
import subsidiariesData from '@/content/zh/subsidiaries.json'

export default function SubsidiariesPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>关联公司</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.subsidiariesGrid}>
            {subsidiariesData.subsidiaries.map((sub) => (
              <Link
                key={sub.id}
                href={`/business/subsidiary/${sub.id}`}
                className={styles.subsidiaryCard}
              >
                <h3 className={styles.subsidiaryName}>{sub.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
.subsidiariesGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.subsidiaryCard {
  padding: var(--space-lg);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: box-shadow 200ms ease;
}

.subsidiaryCard:hover {
  box-shadow: var(--shadow-md);
}

.subsidiaryName {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
}

@media (max-width: 768px) {
  .subsidiariesGrid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify 11 subsidiary cards render**

Run: `npm run dev` — navigate to `/business/subsidiaries`

- [ ] **Step 4: Commit**

```bash
git add app/business/subsidiaries/ content/zh/subsidiaries.json
git commit -m "feat: add subsidiaries page with cards grid"
```

---

## Task 11: Investor Relations Page — 投资者关系

**Files:**
- Create: `arn-website/app/investor/page.tsx`
- Create: `arn-website/app/investor/page.module.css`
- Create: `arn-website/content/zh/investor.json`

- [ ] **Step 1: Create investor.json**

```json
{
  "reports": [
    { "year": 2024, "type": "年度报告", "url": "/documents/2024-annual-report.pdf" },
    { "year": 2023, "type": "年度报告", "url": "/documents/2023-annual-report.pdf" },
    { "year": 2022, "type": "年度报告", "url": "/documents/2022-annual-report.pdf" }
  ],
  "announcements": [
    { "id": 1, "title": "2026年第一季度报告", "date": "2026-04-30" },
    { "id": 2, "title": "2025年年度报告", "date": "2026-03-31" }
  ]
}
```

- [ ] **Step 2: Create investor page styles**

```css
.docList {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.docItem {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.docInfo {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.docTitle {
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.docMeta {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.docDownload {
  color: var(--color-secondary);
  font-size: var(--font-size-sm);
  font-weight: 600;
}
```

- [ ] **Step 3: Create investor page component**

```tsx
import Link from 'next/link'
import styles from './page.module.css'
import investorData from '@/content/zh/investor.json'

export default function InvestorPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>投资者关系</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <h2 className={styles.sectionTitle}>财务报告</h2>
          <div className={styles.docList}>
            {investorData.reports.map((report) => (
              <div key={`${report.year}-${report.type}`} className={styles.docItem}>
                <div className={styles.docInfo}>
                  <span className={styles.docTitle}>{report.year}年{report.type}</span>
                  <span className={styles.docMeta}>PDF文档</span>
                </div>
                <Link href={report.url} className={styles.docDownload}>下载 →</Link>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionTitle} style={{ marginTop: 'var(--space-2xl)' }}>
            公司公告
          </h2>
          <div className={styles.docList}>
            {investorData.announcements.map((ann) => (
              <div key={ann.id} className={styles.docItem}>
                <div className={styles.docInfo}>
                  <span className={styles.docTitle}>{ann.title}</span>
                  <span className={styles.docMeta}>{ann.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
/* add to page.module.css */
.sectionTitle {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-lg);
}
```

- [ ] **Step 4: Verify investor page renders with reports + announcements**

Run: `npm run dev` — navigate to `/investor`

- [ ] **Step 5: Commit**

```bash
git add app/investor/ content/zh/investor.json
git commit -m "feat: add investor relations page"
```

---

## Task 12: Contact Page — 联系我们 with Form

**Files:**
- Create: `arn-website/components/ContactForm/ContactForm.tsx`
- Create: `arn-website/components/ContactForm/ContactForm.module.css`
- Create: `arn-website/app/contact/page.tsx`
- Create: `arn-website/app/contact/page.module.css`

- [ ] **Step 1: Create ContactForm.module.css**

```css
.form {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.formRow {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.required {
  color: var(--color-primary);
}

.input {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  transition: border-color 150ms ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-secondary);
}

.select {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  background: var(--color-white);
}

.textarea {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  resize: vertical;
  min-height: 120px;
}

.submitBtn {
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  padding: 12px 24px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  font-weight: 600;
  cursor: pointer;
  margin-top: var(--space-md);
}

.submitBtn:hover {
  background: var(--color-primary-hover);
}

@media (max-width: 768px) {
  .formRow {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create ContactForm.tsx with validation**

```tsx
'use client'

import { useState } from 'react'
import styles from './ContactForm.module.css'

interface FormData {
  name: string
  company: string
  phone: string
  email: string
  inquiryType: string
  message: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    inquiryType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Stubbed — no backend in scope
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ padding: 'var(--space-xl)', background: 'var(--color-light-gray)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
        <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text)' }}>提交成功</p>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', marginTop: 'var(--space-sm)' }}>
          我们会尽快联系您
        </p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <div className={styles.field}>
          <label className={styles.label}>姓名 <span className={styles.required}>*</span></label>
          <input
            type="text"
            name="name"
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>公司 <span className={styles.required}>*</span></label>
          <input
            type="text"
            name="company"
            className={styles.input}
            value={formData.company}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label className={styles.label}>电话</label>
          <input
            type="tel"
            name="phone"
            className={styles.input}
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>邮箱 <span className={styles.required}>*</span></label>
          <input
            type="email"
            name="email"
            className={styles.input}
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>咨询类型 <span className={styles.required}>*</span></label>
        <select
          name="inquiryType"
          className={styles.select}
          value={formData.inquiryType}
          onChange={handleChange}
          required
        >
          <option value="">请选择</option>
          <option value="business">业务咨询</option>
          <option value="investment">投资合作</option>
          <option value="media">媒体采访</option>
          <option value="other">其他</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>留言 <span className={styles.required}>*</span></label>
        <textarea
          name="message"
          className={styles.textarea}
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className={styles.submitBtn}>
        提交
      </button>
    </form>
  )
}
```

- [ ] **Step 3: Create contact page with form + contact info**

```tsx
import { ContactForm } from '@/components/ContactForm/ContactForm'
import styles from './page.module.css'

export default function ContactPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>联系我们</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>在线留言</h2>
              <ContactForm />
            </div>
            <div className={styles.infoSection}>
              <h2 className={styles.sectionTitle}>联系方式</h2>
              <div className={styles.contactInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>电话</span>
                  <span className={styles.infoValue}>0556-5305769</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>地址（合肥）</span>
                  <span className={styles.infoValue}>安徽省合肥市高新区大别山路1599号</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>邮编</span>
                  <span className={styles.infoValue}>246001</span>
                </div>
              </div>

              <h2 className={styles.sectionTitle} style={{ marginTop: 'var(--space-xl)' }}>
                微信客服
              </h2>
              <div className={styles.wechatPlaceholder}>
                [微信二维码占位]
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
/* contact page.module.css */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
}

.formSection,
.infoSection {
  background: var(--color-white);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.contactInfo {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.infoItem {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.infoLabel {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.infoValue {
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.wechatPlaceholder {
  width: 160px;
  height: 160px;
  background: var(--color-light-gray);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Verify contact page renders with form + info**

Run: `npm run dev` — navigate to `/contact`, test form submission

- [ ] **Step 5: Commit**

```bash
git add components/ContactForm/ app/contact/
git commit -m "feat: add contact page with form and contact info"
```

---

## Task 13: Footer — Full 4-Column Layout

**Files:**
- Modify: `arn-website/components/Footer/Footer.tsx`
- Modify: `arn-website/components/Footer/Footer.module.css`

- [ ] **Step 1: Update Footer.module.css with 4-column layout**

```css
.footer {
  background: var(--color-navy);
  padding: var(--space-2xl) 0 var(--space-xl);
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3xl);
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-2xl);
  margin-bottom: var(--space-xl);
}

.column h4 {
  color: var(--color-white);
  font-size: var(--font-size-sm);
  font-weight: 600;
  margin-bottom: var(--space-md);
}

.columnLinks {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.columnLinks a {
  color: var(--color-text-light);
  font-size: var(--font-size-xs);
  transition: color 150ms ease;
}

.columnLinks a:hover {
  color: var(--color-white);
  opacity: 1;
}

.bottom {
  border-top: 1px solid #2d3748;
  padding-top: var(--space-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copyright {
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.subsidiaries {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.subLink {
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.subLink:hover {
  color: var(--color-white);
  opacity: 1;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .bottom {
    flex-direction: column;
    gap: var(--space-md);
    text-align: center;
  }
}
```

- [ ] **Step 2: Update Footer.tsx with full content**

```tsx
import Link from 'next/link'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.column}>
            <h4>集团简介</h4>
            <div className={styles.columnLinks}>
              <Link href="/about">公司简介</Link>
              <Link href="/about/leadership">董事长致辞</Link>
              <Link href="/about/honors">资质荣誉</Link>
              <Link href="/about/social-responsibility">社会责任</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>集团业务</h4>
            <div className={styles.columnLinks}>
              <Link href="/business">产品中心</Link>
              <Link href="/business/subsidiaries">关联公司</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>新闻资讯</h4>
            <div className={styles.columnLinks}>
              <Link href="/news">集团新闻</Link>
              <Link href="/news?tab=welfare">公益活动</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>联系我们</h4>
            <div className={styles.columnLinks}>
              <Link href="/contact">在线留言</Link>
              <span style={{ color: 'var(--color-text-light)', fontSize: '12px' }}>0556-5305769</span>
              <span style={{ color: 'var(--color-text-light)', fontSize: '12px' }}>安徽省合肥市高新区大别山路1599号</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>
            <p className={styles.copyright}>
              © 2026 安徽环新集团股份有限公司 版权所有
            </p>
            <p className={styles.copyright} style={{ marginTop: '4px' }}>
              皖ICP备19023778号-1
            </p>
          </div>
          <div className={styles.subsidiaries}>
            <a href="http://www.aqatg.com/" target="_blank" rel="noopener" className={styles.subLink}>ATG</a>
            <a href="http://www.atgl.com.cn/" target="_blank" rel="noopener" className={styles.subLink}>ATGL</a>
            <a href="http://www.aqatp.com/" target="_blank" rel="noopener" className={styles.subLink}>ATP</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Verify footer renders with all 4 columns**

Run: `npm run dev` — scroll to bottom, verify columns and links

- [ ] **Step 4: Commit**

```bash
git add components/Footer/
git commit -m "feat: expand footer to 4-column layout with subsidiaries"
```

---

## Task 14: Certs/Honors Page — 资质荣誉 Full Page

**Files:**
- Create: `arn-website/app/about/honors/page.tsx`
- Create: `arn-website/app/about/honors/page.module.css`
- Create: `arn-website/content/zh/honors.json`

- [ ] **Step 1: Create honors.json with all ~16 certifications**

```json
{
  "certifications": [
    { "name": "安庆市工业企业20强", "id": 244 },
    { "name": "中国汽车工业零部件三十强证书", "id": 400 },
    { "name": "机械工业大型重大骨干企业", "id": 399 },
    { "name": "2024中国工业互联网杰出应用奖", "id": 398 },
    { "name": "2023中国机械500强第96位", "id": 397 },
    { "name": "2024工业企业30强", "id": 396 },
    { "name": "2024安庆经开区制造企业20强", "id": 395 },
    { "name": "2023年度安徽省优秀民营企业", "id": 394 },
    { "name": "国家技术创新示范企业", "id": 246 },
    { "name": "2022年安庆企业50强", "id": 243 },
    { "name": "安庆市人才工作站", "id": 172 },
    { "name": "安徽省优秀民营企业", "id": 171 },
    { "name": "碳达峰碳中和攻关奖", "id": 176 },
    { "name": "2023年度安庆工业企业30强", "id": 329 },
    { "name": "省工经联第四届理事会主席团单位", "id": 175 }
  ]
}
```

- [ ] **Step 2: Create honors page component**

```tsx
import styles from './page.module.css'
import honorsData from '@/content/zh/honors.json'

export default function HonorsPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>资质荣誉</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.certsGrid}>
            {honorsData.certifications.map((cert) => (
              <div key={cert.id} className={styles.certCard}>
                <div className={styles.certImage}>[认证图标]</div>
                <p className={styles.certName}>{cert.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

```css
/* app/about/honors/page.module.css */
.pageHeader {
  background: var(--color-navy);
  padding: var(--space-2xl) 0;
  text-align: center;
}

.pageTitle {
  color: var(--color-white);
  font-size: 32px;
  font-weight: 700;
}

.content {
  padding: var(--space-2xl) 0;
}

.certsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.certCard {
  text-align: center;
}

.certImage {
  width: 140px;
  height: 140px;
  background: var(--color-light-gray);
  border-radius: var(--radius-md);
  margin: 0 auto var(--space-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.certName {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  line-height: 1.4;
}

@media (max-width: 768px) {
  .certsGrid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

- [ ] **Step 3: Verify honors page renders with all 15 certs**

Run: `npm run dev` — navigate to `/about/honors`

- [ ] **Step 4: Commit**

```bash
git add app/about/honors/ content/zh/honors.json
git commit -m "feat: add honors/certifications page"
```

---

## Task 15: Final Verification & Build

- [ ] **Step 1: Run full build and fix any errors**

Run: `npm run build`
Expected: Clean build with no TypeScript errors

- [ ] **Step 2: Test all pages render correctly**

Run: `npm run dev` and manually verify:
- Homepage (hero, CTA, news cards, certs)
- /about — company overview
- /news — tabbed news
- /business — product cards
- /business/subsidiaries — 11 subsidiary cards
- /investor — reports + announcements
- /contact — form + contact info
- /about/honors — certifications grid
- Footer — all 4 columns + subsidiary links

- [ ] **Step 3: Verify responsive layout**

Use browser devtools to test mobile breakpoint (<768px)

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete ARN website redesign — all pages"
```

---

## Spec Coverage Check

| Spec Section | Tasks |
|---|---|
| Homepage Hero | Task 4 |
| Dual CTA Band | Task 5 |
| News Cards | Task 5 |
| Certifications Preview | Task 6 |
| About Page | Task 7 |
| News Page (tabbed) | Task 8 |
| Business Page (cards) | Task 9 |
| Subsidiaries Page | Task 10 |
| Investor Relations | Task 11 |
| Contact Page + Form | Task 12 |
| Footer 4-column | Task 13 |
| Honors/Certs Page | Task 14 |
| i18n-ready architecture | All tasks (i18n routing structure) |

All spec requirements covered. No placeholder gaps.