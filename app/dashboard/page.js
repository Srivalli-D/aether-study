'use client'
import { motion } from 'framer-motion'
import FocusTimer from '@/components/Dashboard/FocusTimer'
import Glass from '@/components/ui/Glass'
import { CheckCircle2, TrendingUp, Calendar, Zap } from 'lucide-react'
import styles from './page.module.css'

export default function DashboardPage() {
  const stats = [
    { label: 'Study Streak', value: '12 Days', icon: <TrendingUp size={20} />, color: '#00f2ff' },
    { label: 'Tasks Done', value: '48', icon: <CheckCircle2 size={20} />, color: '#7000ff' },
    { label: 'Hours Focused', value: '124h', icon: <Zap size={20} />, color: '#ffaa00' },
  ]

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.welcome}>Welcome back, <span className={styles.userName}>Scholar</span></h1>
          <p className={styles.date}>It's Tuesday, May 5th, 2026</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.auraBadge}>Aura: Focused</div>
        </div>
      </header>

      <section className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Glass className={styles.statCard}>
              <div className={styles.statIcon} style={{ color: stat.color, background: `${stat.color}15` }}>
                {stat.icon}
              </div>
              <div className={styles.statInfo}>
                <p className={styles.statLabel}>{stat.label}</p>
                <h3 className={styles.statValue}>{stat.value}</h3>
              </div>
            </Glass>
          </motion.div>
        ))}
      </section>

      <section className={styles.mainGrid}>
        <div className={styles.leftCol}>
          <FocusTimer />
        </div>
        <div className={styles.rightCol}>
          <Glass className={styles.taskCard}>
            <div className={styles.cardHeader}>
              <h2>Active Tasks</h2>
              <button className={styles.addBtn}>+</button>
            </div>
            <div className={styles.taskList}>
              <TaskItem title="Math Assignment - Calculus" priority="high" />
              <TaskItem title="History Essay Draft" priority="medium" />
              <TaskItem title="Physics Lab Report" priority="low" />
            </div>
          </Glass>
        </div>
      </section>
    </div>
  )
}

function TaskItem({ title, priority }) {
  return (
    <div className={styles.taskItem}>
      <div className={`${styles.priorityDot} ${styles[priority]}`} />
      <span className={styles.taskTitle}>{title}</span>
      <CheckCircle2 className={styles.completeIcon} size={18} />
    </div>
  )
}
