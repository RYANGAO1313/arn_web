'use client'

import Link from 'next/link'
import styles from './page.module.css'
import newsData from '@/data/news/company_news.json'
import type { NewsItem } from '@/types/news'

const typedNewsData = newsData as NewsItem[]
const latestNews: NewsItem[] = typedNewsData.slice(0, 2)

const stats = [
  { value: '60+', label: '年行业经验' },
  { value: '15', label: '家合资企业' },
  { value: '20+', label: '家全资子公司' },
  { value: '30+', label: '家关联公司' },
]

const businessCards = [
  { name: '活塞环', desc: '市场占有率领先', icon: '◉' },
  { name: '气门座圈', desc: '精密制造工艺', icon: '◉' },
  { name: '动力电池', desc: '新能源核心', icon: '◉' },
  { name: '特种钢型材', desc: '高品质材料', icon: '◉' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <p className={styles.heroTagline}>60年品牌 · 创新驱动</p>
          <h1 className={styles.heroTitle}>安徽环新集团</h1>
          <p className={styles.heroSubtitle}>汽车关键零部件研发 · 制造 · 销售</p>
          <div className={styles.heroActions}>
            <Link href="/business" className={styles.primaryBtn}>查看产品</Link>
            <Link href="/about" className={styles.secondaryBtn}>了解更多</Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Section */}
      <section className={styles.businessSection}>
        <div className="container">
          <div className={styles.businessHeader}>
            <h2 className={styles.businessTitle}>核心业务</h2>
            <p className={styles.businessSubtitle}>专注汽车关键零部件研发与制造</p>
          </div>
          <div className={styles.businessGrid}>
            {businessCards.map((card) => (
              <Link key={card.name} href="/business" className={styles.businessCard}>
                <div className={styles.businessIcon}>{card.icon}</div>
                <h3 className={styles.businessCardTitle}>{card.name}</h3>
                <p className={styles.businessCardDesc}>{card.desc}</p>
                <span className={styles.businessLink}>MORE →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className={styles.newsSection}>
        <div className="container">
          <div className={styles.newsHeader}>
            <h2 className={styles.newsTitle}>新闻动态</h2>
            <Link href="/news" className={styles.newsViewAll}>
              查看全部
              <span>→</span>
            </Link>
          </div>
          <div className={styles.newsGrid}>
            {latestNews.map((news) => (
              <Link key={news.id} href={`/news/${news.id}`} className={styles.newsCard}>
                <div>
                  <p className={styles.newsDate}>{news.date}</p>
                  <h3 className={styles.newsCardTitle}>{news.title}</h3>
                </div>
                <span className={styles.newsArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}