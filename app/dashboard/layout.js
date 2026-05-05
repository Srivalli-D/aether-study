import Sidebar from '@/components/Dashboard/Sidebar'
import styles from './layout.module.css'

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  )
}
