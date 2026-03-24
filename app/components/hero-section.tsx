"use client"

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const TARGET_DATE = new Date('2026-05-09T23:30:00-03:00').getTime()

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(): TimeLeft {
  const now = Date.now()
  const diff = Math.max(TARGET_DATE - now, 0)
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center rounded-lg bg-neon-dark/80 border border-neon-pink/30 box-neon-glow">
        <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[var(--font-outfit)]">
          {String(value ?? 0).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-xs sm:text-sm text-neon-pink/80 uppercase tracking-widest">{label ?? ''}</span>
    </div>
  )
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setMounted(true)
    setTimeLeft(calculateTimeLeft())
    intervalRef.current = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://cdn.abacus.ai/images/0026077e-1c8c-4c39-8acb-dc369c1e2c0f.png"
          alt="Cinema nightclub party atmosphere with neon lights"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-neon-darker/60 to-neon-darker" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pt-16 pb-8">
        {/* Party emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="text-5xl sm:text-6xl mb-4"
        >
          🎬
        </motion.div>

        {/* Invitation phrase */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight animate-glow leading-tight"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          <span className="block text-white/90">Você foi convocado</span>
          <span className="block text-white/90">para a</span>
        </motion.h1>

        {/* Event name */}
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-purple to-neon-pink animate-glow"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          Party Open Bar no Cinema 🍿
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-3 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl"
        >
          Aniversário do{' '}
          <span className="text-neon-pink font-semibold">Andrey Felipe</span>{' '}
          <span className="text-white/40">•</span>{' '}
          Estação NET Rio, Botafogo
        </motion.p>

        {/* Date badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neon-purple/50 bg-neon-purple/10 backdrop-blur-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neon-purple"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          <span className="text-sm sm:text-base font-medium text-white/90">9 de Maio de 2026 — 23:30</span>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-10"
        >
          <p className="text-sm sm:text-base text-neon-magenta/80 uppercase tracking-[0.2em] mb-4 font-medium">
            🔥 A loucura começa em
          </p>
          <div className="flex gap-3 sm:gap-4 md:gap-6">
            <CountdownUnit value={timeLeft?.days ?? 0} label="Dias" />
            <CountdownUnit value={timeLeft?.hours ?? 0} label="Horas" />
            <CountdownUnit value={timeLeft?.minutes ?? 0} label="Min" />
            <CountdownUnit value={timeLeft?.seconds ?? 0} label="Seg" />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16 animate-float"
        >
          <svg xmlns="https://static.vecteezy.com/system/resources/thumbnails/046/595/095/small_2x/icon-of-three-arrows-pointing-downward-in-a-minimalist-black-and-white-style-vector.jpg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/40"><path d="m6 9 6 6 6-6"/></svg>
        </motion.div>
      </div>
    </section>
  )
}
