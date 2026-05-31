import Link from 'next/link'
import styles from './page.module.css'
import investorData from '@/content/zh/investor.json'

export default function InvestorPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>投资者关系</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <h2 className={styles.sectionTitle}>财务报告</h2>
          <div className={styles.docList}>
            {investorData.reports.map((report) => (
              <div key={`${report.year}-${report.type}`} className={styles.docItem}>
                <div className={styles.docInfo}>
                  <span className={styles.docTitle}>{report.year}年{report.type}</span>
                  <span className={styles.docMeta}>PDF文档</span>
                </div>
                <Link href={report.url} className={styles.docDownload}>下载 →</Link>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionTitle} style={{ marginTop: 'var(--space-2xl)' }}>
            公司公告
          </h2>
          <div className={styles.docList}>
            {investorData.announcements.map((ann) => (
              <div key={ann.id} className={styles.docItem}>
                <div className={styles.docInfo}>
                  <span className={styles.docTitle}>{ann.title}</span>
                  <span className={styles.docMeta}>{ann.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}