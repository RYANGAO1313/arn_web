import Link from 'next/link'
import styles from './page.module.css'
import productsData from '@/data/business/products.json'
import businessData from '@/content/zh/business.json'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return businessData.categories.map((cat) => ({
    slug: cat.slug,
  }))
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  const product = productsData.find((p) => p.id === slug)
  const category = businessData.categories.find((c) => c.slug === slug)

  if (!product || !category) {
    return (
      <div className={styles.notFound}>
        <h1>产品未找到</h1>
        <Link href="/business">返回业务列表</Link>
      </div>
    )
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>{category.name}</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.productLayout}>
            <div className={styles.productMain}>
              <div className={styles.productCard}>
                <div className={styles.productImagePlaceholder}>[产品图片]</div>
                <div className={styles.productInfo}>
                  <h2 className={styles.productName}>{product.fullName}</h2>
                  <p className={styles.productDesc}>{product.capacity}</p>
                </div>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>公司简介</h3>
                <p className={styles.description}>{product.description}</p>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>核心优势</h3>
                <ul className={styles.featureList}>
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>主要产品</h3>
                <div className={styles.productTags}>
                  {product.products.map((p) => (
                    <span key={p} className={styles.productTag}>{p}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.productSidebar}>
              <div className={styles.sidebarCard}>
                <h4 className={styles.sidebarTitle}>基本信息</h4>
                <div className={styles.infoList}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>成立时间</span>
                    <span className={styles.infoValue}>{product.founded}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>投资规模</span>
                    <span className={styles.infoValue}>{product.investment}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>产能规模</span>
                    <span className={styles.infoValue}>{product.capacity}</span>
                  </div>
                </div>
              </div>

              <div className={styles.sidebarCard}>
                <h4 className={styles.sidebarTitle}>合作方</h4>
                <ul className={styles.partnersList}>
                  {product.partners.map((partner, index) => (
                    <li key={index}>{partner}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.sidebarCard}>
                <h4 className={styles.sidebarTitle}>技术优势</h4>
                <p className={styles.techAdvantage}>{product.techAdvantage}</p>
              </div>
            </div>
          </div>

          <div className={styles.backSection}>
            <Link href="/business" className={styles.backLink}>← 返回集团业务</Link>
          </div>
        </div>
      </section>
    </>
  )
}