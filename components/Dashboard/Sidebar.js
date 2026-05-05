'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Book, Clock, Settings, LogOut, Sparkles } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const menuItems = [
    { name: 'Overview', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Vault', href: '/vault', icon: <Book size={20} /> },
    { name: 'Focus', href: '/focus', icon: <Clock size={20} /> },
    { name: 'Settings', href: '/settings', icon: <Settings size={20} /> },
  ]

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <Sparkles className={styles.logoIcon} />
        <span>Aether</span>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <button onClick={handleLogout} className={styles.logoutBtn}>
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  )
}
