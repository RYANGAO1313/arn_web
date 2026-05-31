'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface FormData {
  name: string
  company: string
  phone: string
  email: string
  inquiryType: string
  message: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    inquiryType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>联系我们</h1>
        </div>
      </div>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>在线留言</h2>
              {submitted ? (
                <div className={styles.successMessage}>
                  <p>提交成功</p>
                  <p>我们会尽快联系您</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>姓名 <span className={styles.required}>*</span></label>
                      <input type="text" name="name" className={styles.input} value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>公司 <span className={styles.required}>*</span></label>
                      <input type="text" name="company" className={styles.input} value={formData.company} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>电话</label>
                      <input type="tel" name="phone" className={styles.input} value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>邮箱 <span className={styles.required}>*</span></label>
                      <input type="email" name="email" className={styles.input} value={formData.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>咨询类型 <span className={styles.required}>*</span></label>
                    <select name="inquiryType" className={styles.select} value={formData.inquiryType} onChange={handleChange} required>
                      <option value="">请选择</option>
                      <option value="business">业务咨询</option>
                      <option value="investment">投资合作</option>
                      <option value="media">媒体采访</option>
                      <option value="other">其他</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>留言 <span className={styles.required}>*</span></label>
                    <textarea name="message" className={styles.textarea} value={formData.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className={styles.submitBtn}>提交</button>
                </form>
              )}
            </div>
            <div className={styles.infoSection}>
              <h2 className={styles.sectionTitle}>联系方式</h2>
              <div className={styles.contactInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>电话</span>
                  <span className={styles.infoValue}>0556-5305769</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>地址（合肥）</span>
                  <span className={styles.infoValue}>安徽省合肥市高新区大别山路1599号</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>邮编</span>
                  <span className={styles.infoValue}>246001</span>
                </div>
              </div>
              <h2 className={styles.sectionTitle} style={{ marginTop: 'var(--space-xl)' }}>微信客服</h2>
              <div className={styles.wechatPlaceholder}>[微信二维码占位]</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}