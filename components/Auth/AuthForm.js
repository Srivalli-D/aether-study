'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Glass from '@/components/ui/Glass'
import { createClient } from '@/lib/supabase'
import styles from './Auth.module.css'

export default function AuthForm({ mode = 'login' }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/api/auth/callback`,
          }
        })
        if (error) throw error
        alert('Check your email for the confirmation link!')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Glass className={styles.card}>
          <h2 className={styles.title}>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p className={styles.subtitle}>
            {mode === 'login' ? 'Enter your credentials to access Aether.' : 'Join the elite study sanctuary.'}
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <Button type="submit" disabled={loading} className={styles.submitBtn}>
              {loading ? 'Processing...' : mode === 'login' ? 'Login' : 'Sign Up'}
            </Button>
          </form>

          <div className={styles.footer}>
            {mode === 'login' ? (
              <p>Don't have an account? <Link href="/signup">Sign Up</Link></p>
            ) : (
              <p>Already have an account? <Link href="/login">Login</Link></p>
            )}
          </div>
        </Glass>
      </motion.div>
    </div>
  )
}
