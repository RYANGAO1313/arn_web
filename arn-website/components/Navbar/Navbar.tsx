'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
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
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>ARN</Link>

        <div className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ''}`}
              onClick={handleLinkClick}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className={styles.actions}>
          <span className={styles.langSwitch}>中文 | EN</span>
          <Link href="/contact" className={styles.contactBtn}>
            联系我们
          </Link>
          <button
            className={styles.hamburger}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}