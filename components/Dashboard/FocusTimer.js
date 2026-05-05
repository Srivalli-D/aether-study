'use client'
import { useState, useEffect } from 'react'
import Glass from '@/components/ui/Glass'
import Button from '@/components/ui/Button'
import { Play, Pause, RotateCcw, Coffee } from 'lucide-react'
import styles from './FocusTimer.module.css'

export default function FocusTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [mode, setMode] = useState('focus') // focus or break

  useEffect(() => {
    let interval = null
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      clearInterval(interval)
      setIsActive(false)
      // Play sound or notification here
    }
    return () => clearInterval(interval)
  }, [isActive, timeLeft])

  const toggleTimer = () => setIsActive(!isActive)
  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <Glass className={styles.timerCard}>
      <div className={styles.header}>
        <div className={styles.modeBadge}>
          {mode === 'focus' ? <Sparkles size={14} /> : <Coffee size={14} />}
          <span>{mode === 'focus' ? 'Deep Focus' : 'Short Break'}</span>
        </div>
      </div>

      <div className={styles.display}>
        <h1 className={styles.time}>{formatTime(timeLeft)}</h1>
      </div>

      <div className={styles.controls}>
        <Button variant="secondary" onClick={resetTimer}>
          <RotateCcw size={18} />
        </Button>
        <Button onClick={toggleTimer} className={styles.mainBtn}>
          {isActive ? <Pause size={20} /> : <Play size={20} />}
          <span>{isActive ? 'Pause' : 'Start Session'}</span>
        </Button>
      </div>
    </Glass>
  )
}

function Sparkles({ size }) {
  return <div style={{ width: size, height: size, background: 'var(--accent-primary)', borderRadius: '50%' }} />
}
