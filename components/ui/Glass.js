'use client'
import styles from './Glass.module.css'

export default function Glass({ children, className = '', ...props }) {
  return (
    <div className={`glass ${styles.glass} ${className}`} {...props}>
      {children}
    </div>
  )
}
