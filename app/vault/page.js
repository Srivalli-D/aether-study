'use client'
import { useState } from 'react'
import Sidebar from '@/components/Dashboard/Sidebar'
import Glass from '@/components/ui/Glass'
import Button from '@/components/ui/Button'
import { Search, Plus, FileText, Folder, MoreVertical } from 'lucide-react'
import styles from './vault.module.css'

export default function VaultPage() {
  const [view, setView] = useState('grid')

  const notes = [
    { title: 'Neural Networks 101', date: '2 hours ago', type: 'note' },
    { title: 'World History - Renaissance', date: 'Yesterday', type: 'note' },
    { title: 'Calculus Cheat Sheet', date: 'May 3, 2026', type: 'pdf' },
    { title: 'Biology Lab Notes', date: 'Apr 30, 2026', type: 'note' },
  ]

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1>Digital Vault</h1>
            <p className={styles.subtitle}>Securely store your knowledge assets.</p>
          </div>
          <Button>
            <Plus size={18} />
            <span>New Note</span>
          </Button>
        </header>

        <section className={styles.toolbar}>
          <div className={styles.searchBar}>
            <Search size={18} className={styles.searchIcon} />
            <input type="text" placeholder="Search your vault..." />
          </div>
          <div className={styles.viewToggle}>
            <button className={view === 'grid' ? styles.activeView : ''} onClick={() => setView('grid')}>Grid</button>
            <button className={view === 'list' ? styles.activeView : ''} onClick={() => setView('list')}>List</button>
          </div>
        </section>

        <section className={view === 'grid' ? styles.grid : styles.list}>
          {notes.map((note) => (
            <Glass key={note.title} className={styles.noteCard}>
              <div className={styles.noteIcon}>
                {note.type === 'pdf' ? <FileText color="#ff4444" /> : <FileText color="var(--accent-primary)" />}
              </div>
              <div className={styles.noteContent}>
                <h3>{note.title}</h3>
                <p>{note.date}</p>
              </div>
              <button className={styles.moreBtn}>
                <MoreVertical size={16} />
              </button>
            </Glass>
          ))}
        </section>
      </main>
    </div>
  )
}
