'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './page.module.css'
import newsData from '@/data/news/company_news.json'
import welfareData from '@/data/welfare/public_welfare.json'
import type { NewsItem } from '@/types/news'

const typedNewsData = newsData as NewsItem[]
const typedWelfareData = welfareData as NewsItem[]

const PAGE_SIZE = 10

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<'company' | 'welfare'>('company')
  const [currentPage, setCurrentPage] = useState(1)

  const news = activeTab === 'company' ? typedNewsData : typedWelfareData
  const totalPages = Math.ceil(news.length / PAGE_SIZE)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paginatedNews = news.slice(startIndex, startIndex + PAGE_SIZE)
  const featuredNews = paginatedNews[0]
  const listNews = paginatedNews.slice(1)

  const handleTabChange = (tab: 'company' | 'welfare') => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('zh-CN', { month: 'short' }),
      year: date.getFullYear()
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <Image
            src="/data/images/about/products_001.jpg"
            alt="安徽环新集团新闻"
            fill
            priority
            className={styles.heroBgImage}
          />
        </div>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroPattern}></div>
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>ARN NEWS</div>
          <h1 className={styles.heroTitle}>新闻资讯</h1>
          <p className={styles.heroSubtitle}>了解环新集团最新动态</p>
        </div>
        <div className={styles.heroDecor}>
          <div className={styles.heroDecorLine}></div>
          <div className={styles.heroDecorDot}></div>
          <div className={styles.heroDecorLine}></div>
        </div>
      </section>

      {/* News Content */}
      <section className={styles.contentSection}>
        <div className="container">
          {/* Tab Navigation */}
          <div className={styles.tabNav}>
            <button
              className={`${styles.tabBtn} ${activeTab === 'company' ? styles.tabActive : ''}`}
              onClick={() => handleTabChange('company')}
            >
              <span className={styles.tabIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <line x1="3" y1="9" x2="21" y2="9"/>
                  <line x1="9" y1="21" x2="9" y2="9"/>
                </svg>
              </span>
              集团新闻
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === 'welfare' ? styles.tabActive : ''}`}
              onClick={() => handleTabChange('welfare')}
            >
              <span className={styles.tabIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </span>
              公益活动
            </button>
           <div className={styles.tabIndicator} style={{ left: activeTab === 'company' ? '0' : '50%' }}></div>
          </div>

          {/* Featured News */}
          {featuredNews && (
            <div className={styles.featuredSection}>
              <Link href={`/news/${featuredNews.id}`} className={styles.featuredCard}>
                <div className={styles.featuredImage}>
                  <div className={styles.featuredImagePlaceholder}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21,15 16,10 5,21"/>
                    </svg>
                  </div>
                </div>
                <div className={styles.featuredContent}>
                  <div className={styles.featuredMeta}>
                    <span className={styles.featuredDate}>
                      {formatDate(featuredNews.date).day}
                    </span>
                    <span className={styles.featuredMonth}>
                      {formatDate(featuredNews.date).month}
                    </span>
                  </div>
                  <h2 className={styles.featuredTitle}>{featuredNews.title}</h2>
                  <p className={styles.featuredExcerpt}>{featuredNews.excerpt}</p>
                  <div className={styles.featuredFooter}>
                    <span className={styles.featuredAuthor}>{featuredNews.author}</span>
                    <span className={styles.featuredCta}>
                      阅读全文
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12,5 19,12 12,19"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* News Grid */}
          {listNews.length > 0 && (
            <div className={styles.newsGrid}>
              {listNews.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className={styles.newsCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.newsCardDate}>
                    <span className={styles.newsCardDay}>{formatDate(item.date).day}</span>
                    <span className={styles.newsCardMonth}>{formatDate(item.date).month}</span>
                  </div>
                  <div className={styles.newsCardContent}>
                    <h3 className={styles.newsCardTitle}>{item.title}</h3>
                    <span className={styles.newsCardAuthor}>{item.author}</span>
                  </div>
                  <div className={styles.newsCardArrow}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12,5 19,12 12,19"/>
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {paginatedNews.length === 0 && (
            <div className={styles.emptyState}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M142H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
              <p>暂无新闻</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15,18 9,12 15,6"/>
                </svg>
               上一页
              </button>
              <div className={styles.pageNumbers}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
                  <button
                    key={num}
                    className={`${styles.pageNum} ${num === currentPage ? styles.pageNumActive : ''}`}
                    onClick={() => setCurrentPage(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                下一页
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}