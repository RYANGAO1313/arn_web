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