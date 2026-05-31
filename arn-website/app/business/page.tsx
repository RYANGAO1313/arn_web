import Link from 'next/link'
import styles from './page.module.css'
import businessData from '@/content/zh/business.json'

export default function BusinessPage() {
  const manufacturing = businessData.categories.filter(c => c.category === 'manufacturing')
  const sales = businessData.categories.filter(c => c.category === 'sales')

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>集团业务</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>零部件制造</h2>
            <div className={styles.businessGrid}>
              {manufacturing.map((cat) => (
                <Link key={cat.slug} href={`/business/${cat.slug}`} className={styles.card}>
                  <div className={styles.cardImage}>{cat.company}</div>
                  <h3 className={styles.cardTitle}>{cat.name}</h3>
                  <p className={styles.cardDesc}>{cat.description}</p>
                  <span className={styles.cardLink}>MORE →</span>
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>销售贸易</h2>
            <div className={styles.businessGrid}>
              {sales.map((cat) => (
                <Link key={cat.slug} href={`/business/${cat.slug}`} className={styles.card}>
                  <div className={styles.cardImage}>{cat.company}</div>
                  <h3 className={styles.cardTitle}>{cat.name}</h3>
                  <p className={styles.cardDesc}>{cat.description}</p>
                  <span className={styles.cardLink}>MORE →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}