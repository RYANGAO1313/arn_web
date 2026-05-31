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

  const handleTabChange = (tab: 'company' | 'welfare') => {
    setActiveTab(tab)
    setCurrentPage(1)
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
        <div className={styles.heroPattern}></div>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>新闻资讯</h1>
          <p className={styles.heroSubtitle}>了解环新集团最新动态</p>
          <div className={styles.heroAccent}></div>
        </div>
        <div className={styles.heroScroll}>
          <div className={styles.heroScrollLine}></div>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'company' ? styles.tabActive : ''}`}
              onClick={() => handleTabChange('company')}
            >
              集团新闻
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'welfare' ? styles.tabActive : ''}`}
              onClick={() => handleTabChange('welfare')}
            >
              公益活动
            </button>
          </div>

          <div className={styles.newsList}>
            {paginatedNews.map((item) => (
              <Link key={item.id} href={`/news/${item.id}`} className={styles.newsItem}>
                <span className={styles.newsTitle}>{item.title}</span>
                <span className={styles.newsDate}>{item.date}</span>
              </Link>
            ))}
            {paginatedNews.length === 0 && (
              <div className={styles.emptyState}>暂无新闻</div>
            )}
          </div>

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                上一页
              </button>
              <span className={styles.pageInfo}>
                {currentPage} / {totalPages}
              </span>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}