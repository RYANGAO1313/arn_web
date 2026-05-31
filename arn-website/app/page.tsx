'use client'

import Link from 'next/link'
import styles from './page.module.css'
import newsData from '@/data/news/company_news.json'
import type { NewsItem } from '@/types/news'

const typedNewsData = newsData as NewsItem[]
const latestNews: NewsItem[] = typedNewsData.slice(0, 3)

const businessProducts = [
  { name: '活塞环', desc: '市场占有率领先' },
  { name: '气门座圈', desc: '精密制造工艺' },
  { name: '缸套', desc: '高品质材料' },
  { name: '动力电池', desc: '新能源核心' },
]

const stats = [
  { value: '60+', label: '年行业经验' },
  { value: '15', label: '家合资企业' },
  { value: '20+', label: '家全资子公司' },
  { value: '30+', label: '家关联公司' },
]

const topCerts = [
  { name: '国家技术创新示范企业', id: 246 },
  { name: '中国汽车工业零部件三十强', id: 400 },
  { name: '机械工业大型重大骨干企业', id: 399 },
  { name: '2024工业企业30强', id: 396 },
  { name: '安庆市工业企业20强', id: 244 },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.tagline}>60年品牌 · 创新驱动</p>
            <h1 className={styles.headline}>安徽环新集团股份有限公司</h1>
            <p className={styles.subtitle}>汽车关键零部件研发 · 制造 · 销售</p>
            <div className={styles.heroActions}>
              <Link href="/business" className={styles.primaryBtn}>查看产品</Link>
              <Link href="/about" className={styles.secondaryBtn}>了解更多</Link>
            </div>
          </div>
          <div className={styles.heroImageArea}>
            <div className={styles.productPlaceholder}>[产品图片]</div>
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
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>集团业务</h2>
            <p className={styles.sectionSubtitle}>专注汽车关键零部件研发与制造</p>
          </div>
          <div className={styles.businessGrid}>
            <div className={styles.businessMain}>
              <h3 className={styles.businessMainTitle}>核心产品</h3>
              <p className={styles.businessMainDesc}>
                安徽环新集团是专业从事发动机关键零部件、新能源汽车零部件、特种钢型材研发、生产和销售的集团企业。主要产品包括活塞环、气门座圈和导管、活塞和活塞销、缸套、工程弹簧、动力电池、冷却管(板)、特种钢型材、铝合金结构件、压铸零件等。
              </p>
              <div className={styles.businessProducts}>
                {businessProducts.map((p) => (
                  <div key={p.name} className={styles.productItem}>
                    <span className={styles.productIcon}>●</span>
                    <div>
                      <strong>{p.name}</strong>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/business" className={styles.primaryBtn}>了解更多 →</Link>
            </div>
            <div className={styles.businessSidebar}>
              <h3 className={styles.businessSidebarTitle}>业务板块</h3>
              <ul className={styles.businessList}>
                <li><Link href="/business">零部件制造</Link></li>
                <li><Link href="/business">销售贸易</Link></li>
                <li><Link href="/business/subsidiaries">关联公司</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2 className={styles.sectionTitle}>集团简介</h2>
              <p className={styles.aboutDesc}>
                安徽环新集团股份有限公司（ARN）是一家覆盖基础材料和汽车关键零部件研发及生产的专业集团。目前拥有二十家中外合资公司，十二家全资及控股公司，主要从事基础材料研发及应用、新能源、装备制造、出口贸易、汽车销售、汽车零配件销售等业务。
              </p>
              <p className={styles.aboutDesc}>
                 ARN环新人的目标：志在打造中国前列，世界一流的汽车零部件企业！
              </p>
              <div className={styles.aboutFeatures}>
                <div className={styles.aboutFeature}>
                  <span className={styles.featureNum}>01</span>
                  <div>
                    <h4>技术领先</h4>
                    <p>与多家国际知名企业建立合资合作关系</p>
                  </div>
                </div>
                <div className={styles.aboutFeature}>
                  <span className={styles.featureNum}>02</span>
                  <div>
                    <h4>品质卓越</h4>
                    <p>为国内外知名汽车厂商提供配套产品</p>
                  </div>
                </div>
                <div className={styles.aboutFeature}>
                  <span className={styles.featureNum}>03</span>
                  <div>
                    <h4>规模效应</h4>
                    <p>覆盖全国的销售网络和生产基地</p>
                  </div>
                </div>
              </div>
              <Link href="/about" className={styles.secondaryBtnDark}>了解更多 →</Link>
            </div>
            <div className={styles.aboutImage}>
              <div className={styles.aboutImagePlaceholder}>[集团图片]</div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className={styles.newsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>新闻资讯</h2>
          <div className={styles.cardGrid}>
            {latestNews.map((news) => (
              <Link key={news.id} href={`/news/${news.id}`} className={styles.card}>
                <div className={styles.cardImage}>[新闻图片]</div>
                <h3 className={styles.cardTitle}>{news.title}</h3>
                <p className={styles.cardDesc}>{news.date}</p>
                <span className={styles.cardLink}>MORE →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Preview */}
      <section className={styles.certsSection}>
        <div className="container">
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
    </>
  )
}