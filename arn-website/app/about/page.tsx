import styles from './page.module.css'
import aboutData from '@/content/zh/about.json'
import Image from 'next/image'

// World map SVG paths (simplified continent outlines)
const worldMapPaths = [
  { d: "M80,120 L140,80 L180,100 L200,140 L190,180 L150,200 L100,190 L70,160 Z", name: "northAmerica" },
  { d: "M140,220 L180,210 L200,260 L190,320 L150,350 L120,300 L130,240 Z", name: "southAmerica" },
  { d: "M420,100 L480,90 L520,110 L530,150 L490,170 L440,160 L410,130 Z", name: "europe" },
  { d: "M420,180 L480,170 L520,220 L500,300 L440,320 L400,260 L410,200 Z", name: "africa" },
  { d: "M530,80 L620,70 L680,120 L700,180 L650,220 L580,210 L540,150 L520,100 Z", name: "asia" },
  { d: "M650,200 L700,190 L730,230 L710,270 L660,260 L640,230 Z", name: "southeastAsia" },
  { d: "M680,300 L740,290 L780,330 L770,380 L720,390 L680,350 L670,310 Z", name: "australia" },
  { d: "M720,130 L750,120 L760,150 L740,170 L720,160 Z", name: "japanKorea" },
]

const businessAreas = [
  { title: '汽车零部件', desc: '汽车发动机零部件、新能源汽车零部件', src: '/data/images/about/business-energy_001.jpg', alt: '新能源汽车' },
  { title: '材料领域', desc: '高精密、高强度金属复合材料', src: '/data/images/about/business-manufacturing_001.jpg', alt: '精密制造' },
  { title: '高端装备', desc: '专用设备制造', src: '/data/images/about/business-equipment_001.jpg', alt: '智能装备' },
  { title: '贸易服务', desc: '汽车销售与服务、物流', src: '/data/images/about/business-trade_001.jpg', alt: '全球贸易' },
  { title: '资本投资', desc: '投资和管理', src: '/data/images/about/business-capital_001.jpg', alt: '投资管理' },
]

const partners = [
  { name: 'TPR', fullName: '日本帝国活塞环', country: 'JP', top: '25%', left: '78%' },
  { name: 'ART', fullName: '日本雅德金属', country: 'JP', top: '38%', left: '80%' },
  { name: 'AISIN', fullName: '日本爱信精机', country: 'JP', top: '52%', left: '77%' },
  { name: 'Federal Mogul', fullName: '美国Federal Mogul', country: 'US', top: '28%', left: '12%' },
  { name: 'Scherdel', fullName: '德国谢德尔', country: 'DE', top: '20%', left: '49%' },
  { name: '三星SDI', fullName: '韩国三星SDI', country: 'KR', top: '26%', left: '72%' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <Image src="/data/images/about/hero_001.jpg" alt="安徽环新集团智能制造园区" fill priority className={styles.heroBgImage} />
        </div>
        <div className={styles.heroPattern}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>安徽环新集团</h1>
          <p className={styles.heroSubtitle}>志在打造中国前列，世界一流的汽车零部件企业</p>
          <div className={styles.heroAccent}></div>
          <div className={styles.heroStats}>
            {aboutData.stats.map((stat, i) => (
              <div key={i} className={styles.heroStat}>
                <div className={styles.heroStatNumber}>{stat.number}</div>
                <div className={styles.heroStatLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroScroll}>
          <div className={styles.heroScrollLine}></div>
        </div>
      </section>

      {/* Vision Section */}
      <section className={styles.visionSection}>
        <div className="container">
          <div className={styles.visionGrid}>
            <div className={styles.visionText}>
              <div className={styles.visionLabel}>企业愿景</div>
              <blockquote className={styles.visionQuote}>{aboutData.vision}</blockquote>
              <p className={styles.visionDesc}>{aboutData.description}</p>
            </div>
            <div className={styles.visionImage}>
              <Image src="/data/images/about/products_001.jpg" alt="精密制造" fill className={styles.visionImg} />
              <div className={styles.visionOverlay}><span>智能制造 · 绿色生产 · 全球布局</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className={styles.timelineSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>Development History</div>
            <h2 className={styles.sectionTitle}>发展历程</h2>
          </div>
          <div className={styles.timelineTrack}>
            <div className={styles.timelineLine}></div>
            <div className={styles.timelineGrid}>
              {aboutData.milestones.map((m, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineYear}>{m.year}</div>
                  <div className={styles.timelineEvent}>{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business + Partners Section */}
      <section className={styles.businessPartnersSection}>
        <div className="container">
          <div className={styles.businessPartnersLayout}>
            {/* Business Section */}
            <div className={styles.businessColumn}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionLabel}>Business Scope</div>
                <h2 className={styles.sectionTitle}>业务领域</h2>
              </div>
              <div className={styles.businessCardsHorizontal}>
                {businessAreas.map((area, i) => (
                  <div key={i} className={styles.businessCardExpanded}>
                    <div className={styles.businessCardInner}>
                      <div className={styles.businessCardImageWrapper}>
                        <Image src={area.src} alt={area.alt} fill className={styles.businessCardImg} />
                        <div className={styles.businessCardGradient}></div>
                      </div>
                      <div className={styles.businessCardContent}>
                        <span className={styles.businessCardNumber}>0{i + 1}</span>
                        <h3 className={styles.businessCardTitle}>{area.title}</h3>
                        <p className={styles.businessCardDesc}>{area.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partners Section */}
            <div className={styles.partnersColumn}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionLabel}>Global Partners</div>
                <h2 className={styles.sectionTitle}>全球合作伙伴</h2>
              </div>
              <div className={styles.partnersMapContainer}>
                <div className={styles.partnersMap}>
                  <Image
                    src="/data/images/about/partners-styled_001.jpg"
                    alt="全球合作伙伴分布"
                    fill
                    className={styles.partnersMapImg}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>携手共创卓越未来</h2>
          <div className={styles.ctaButtons}>
            <a href="/products" className={`${styles.ctaButton} ${styles.ctaButtonPrimary}`}>了解更多产品</a>
            <a href="/contact" className={`${styles.ctaButton} ${styles.ctaButtonSecondary}`}>联系我们</a>
          </div>
        </div>
      </section>
    </>
  )
}