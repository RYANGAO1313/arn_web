import Link from 'next/link'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.column}>
            <h4>集团简介</h4>
            <div className={styles.columnLinks}>
              <Link href="/about">公司简介</Link>
              <Link href="/about/leadership">董事长致辞</Link>
              <Link href="/about/honors">资质荣誉</Link>
              <Link href="/about/social-responsibility">社会责任</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>集团业务</h4>
            <div className={styles.columnLinks}>
              <Link href="/business">产品中心</Link>
              <Link href="/business/subsidiaries">关联公司</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>新闻资讯</h4>
            <div className={styles.columnLinks}>
              <Link href="/news">集团新闻</Link>
              <Link href="/news?tab=welfare">公益活动</Link>
            </div>
          </div>

          <div className={styles.column}>
            <h4>联系我们</h4>
            <div className={styles.columnLinks}>
              <Link href="/contact">在线留言</Link>
              <span style={{ color: 'var(--color-text-light)', fontSize: '12px' }}>0556-5305769</span>
              <span style={{ color: 'var(--color-text-light)', fontSize: '12px' }}>安徽省合肥市高新区大别山路1599号</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>
            <p className={styles.copyright}>
              © 2026 安徽环新集团股份有限公司 版权所有
            </p>
            <p className={styles.copyright} style={{ marginTop: '4px' }}>
              皖ICP备19023778号-1
            </p>
          </div>
          <div className={styles.subsidiaries}>
            <a href="http://www.aqatg.com/" target="_blank" rel="noopener" className={styles.subLink}>ATG</a>
            <a href="http://www.atgl.com.cn/" target="_blank" rel="noopener" className={styles.subLink}>ATGL</a>
            <a href="http://www.aqatp.com/" target="_blank" rel="noopener" className={styles.subLink}>ATP</a>
          </div>
        </div>
      </div>
    </footer>
  )
}