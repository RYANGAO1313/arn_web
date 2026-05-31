import Link from 'next/link'
import styles from './page.module.css'
import newsData from '@/data/news/company_news.json'
import welfareData from '@/data/welfare/public_welfare.json'
import type { NewsItem } from '@/types/news'
import NewsActions from '@/components/NewsActions/NewsActions'
import BackToTop from '@/components/BackToTop/BackToTop'

const typedNewsData = newsData as NewsItem[]
const typedWelfareData = welfareData as NewsItem[]

interface PageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  const allNews = [...typedNewsData, ...typedWelfareData]
  return allNews.map((news) => ({
    id: news.id,
  }))
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { id } = await params
  const allNews = [...typedNewsData, ...typedWelfareData]
  const currentIndex = allNews.findIndex((n) => n.id === id)
  const newsItem = allNews[currentIndex]
  const prevNews = currentIndex > 0 ? allNews[currentIndex - 1] : null
  const nextNews = currentIndex < allNews.length - 1 ? allNews[currentIndex + 1] : null

  if (!newsItem) {
    return (
      <div className={styles.notFound}>
        <h1>新闻未找到</h1>
        <Link href="/news">返回新闻列表</Link>
      </div>
    )
  }

  const contentLines = newsItem.content.split('\n')
  const skipFirstTitle = contentLines[0]?.startsWith('## ')

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>新闻详情</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.article}>
            <div className={styles.articleHeader}>
              <h1 className={styles.articleTitle}>{newsItem.title}</h1>
              <div className={styles.articleMeta}>
                <span className={styles.metaItem}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  {newsItem.date}
                </span>
                {newsItem.author && (
                  <span className={styles.metaItem}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    {newsItem.author}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.articleBody}>
              <div className={styles.articleContent}>
                {contentLines.map((line, i) => {
                  if (i === 0 && skipFirstTitle) return null

                  if (line.startsWith('## ')) {
                    return <h2 key={i}>{line.slice(3)}</h2>
                  }
                  if (line.startsWith('![')) {
                    const match = line.match(/!\[(.*?)\]\((.*?)\)/)
                    if (match) {
                      return <img key={i} src={match[2]} alt={match[1]} className={styles.articleImage} />
                    }
                    return null
                  }
                  if (line.trim() === '') {
                    return <br key={i} />
                  }
                  const parts = line.split(/(\*\*[^*]+\*\*)/)
                  return (
                    <p key={i}>
                      {parts.map((part, j) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                          return <strong key={j}>{part.slice(2, -2)}</strong>
                        }
                        return part
                      })}
                    </p>
                  )
                })}
              </div>
                        </div>

            <NewsActions url={`/news/${id}`} />

            {(prevNews || nextNews) && (
              <div className={styles.articleNav}>
                {prevNews ? (
                  <Link href={`/news/${prevNews.id}`} className={styles.navLink}>
                    <span className={styles.navLabel}>上一篇</span>
                    <span className={styles.navTitle}>{prevNews.title}</span>
                  </Link>
                ) : <div />}
                {nextNews && (
                  <Link href={`/news/${nextNews.id}`} className={`${styles.navLink} ${styles.navLinkNext}`}>
                    <span className={styles.navLabel}>下一篇</span>
                    <span className={styles.navTitle}>{nextNews.title}</span>
                  </Link>
                )}
              </div>
            )}

            <div className={styles.articleFooter}>
              <Link href="/news" className={styles.backLink}>
                ← 返回新闻列表
              </Link>
            </div>
          </div>
        </div>
      </section>
      <BackToTop />
    </>
  )
}