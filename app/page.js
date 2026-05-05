'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Glass from '@/components/ui/Glass'
import { Sparkles, BookOpen, Clock, ShieldCheck } from 'lucide-react'
import styles from './page.module.css'

export default function LandingPage() {
  return (
    <main className={styles.main}>
      {/* Background Glows */}
      <div className={styles.glowTop} />
      <div className={styles.glowBottom} />

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Sparkles className={styles.logoIcon} />
          <span>Aether</span>
        </div>
        <div className={styles.navLinks}>
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.heroContent}
        >
          <h1 className={styles.title}>
            Master Your Focus with <span className={styles.gradientText}>Aether</span>
          </h1>
          <p className={styles.subtitle}>
            The ultimate study sanctuary designed for high-performance students. 
            Auth, Tasks, Notes, and Deep Focus—all in one premium workspace.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/signup">
              <Button size="lg">Start Studying Now</Button>
            </Link>
            <Button size="lg" variant="secondary">Watch Demo</Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className={styles.heroVisual}
        >
          <Glass className={styles.previewCard}>
            <div className={styles.previewHeader}>
              <div className={styles.previewDot} />
              <div className={styles.previewDot} />
              <div className={styles.previewDot} />
            </div>
            <div className={styles.previewContent}>
              <div className={styles.skeletonLine} style={{ width: '60%' }} />
              <div className={styles.skeletonLine} style={{ width: '80%' }} />
              <div className={styles.skeletonLine} style={{ width: '40%' }} />
              <div className={styles.previewGrid}>
                <div className={styles.skeletonBox} />
                <div className={styles.skeletonBox} />
              </div>
            </div>
          </Glass>
        </motion.div>
      </section>

      <section className={styles.features}>
        <div className={styles.featureGrid}>
          <FeatureCard 
            icon={<ShieldCheck />} 
            title="Secure Auth" 
            desc="Real-time user authentication powered by Supabase."
          />
          <FeatureCard 
            icon={<Clock />} 
            title="Focus Engine" 
            desc="Integrated Pomodoro timer with ambient soundscapes."
          />
          <FeatureCard 
            icon={<BookOpen />} 
            title="Digital Vault" 
            desc="Store and organize your study materials securely."
          />
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© 2026 Aether Study Platform. Built with Next.js & Supabase.</p>
      </footer>
    </main>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Glass className={styles.featureCard}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </Glass>
  )
}
