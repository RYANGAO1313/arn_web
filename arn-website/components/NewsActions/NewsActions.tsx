'use client'

import styles from './NewsActions.module.css'

interface NewsActionsProps {
  url: string
}

export default function NewsActions({ url }: NewsActionsProps) {
  const handleShare = () => {
    navigator.clipboard.writeText(url)
    alert('链接已复制到剪贴板')
  }

  const handleFavorite = () => {
    alert('已收藏')
  }

  return (
    <div className={styles.actions}>
      <button className={styles.btn} onClick={handleShare}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
          <polyline points="16 6 12 2 8 6"></polyline>
          <line x1="12" y1="2" x2="12" y2="15"></line>
        </svg>
        分享
      </button>
      <button className={styles.btn} onClick={handleFavorite}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        收藏
      </button>
    </div>
  )
}