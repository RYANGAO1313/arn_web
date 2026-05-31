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