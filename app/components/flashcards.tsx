"use client"

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ADDRESS = 'Estação NET Rio, Rua Voluntários da Pátria, 35 Botafogo, Rio de Janeiro, RJ'
const ENCODED_ADDRESS = encodeURIComponent(ADDRESS)

const transportLinks = [
  {
    name: 'Google Maps',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    url: `https://www.google.com/maps/search/?api=1&query=${ENCODED_ADDRESS}`,
    color: 'hover:bg-green-600/20 hover:border-green-500/50',
  },
  {
    name: 'Uber',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H8v-2h3v-4H8V9h3V7h2v2h3v2h-3v4h3v2h-3v-0z" opacity="0"/><text x="4" y="17" fontSize="12" fontWeight="bold" fill="currentColor">U</text></svg>
    ),
    url: `https://m.uber.com/ul/?action=setPickup&dropoff[formatted_address]=${ENCODED_ADDRESS}`,
    color: 'hover:bg-white/10 hover:border-white/40',
  },
  {
    name: '99',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><text x="3" y="18" fontSize="14" fontWeight="bold" fill="currentColor">99</text></svg>
    ),
    url: `https://99app.com`,
    color: 'hover:bg-yellow-500/20 hover:border-yellow-500/50',
  },
  {
    name: 'Moovit',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M14 12h4"/></svg>
    ),
    url: `https://moovitapp.com/index/pt-br/transporte_p%C3%BAblico-Botafogo-Rio_de_Janeiro`,
    color: 'hover:bg-blue-500/20 hover:border-blue-500/50',
  },
]

const attractions = [
  { icon: '🍸', title: 'Full Open Bar', desc: 'Drinks, cervejas e muito mais' },
  { icon: '🍕', title: 'Comidas Variadas', desc: 'Cardápio completo' },
  { icon: '🎬', title: 'Salas de Cinema', desc: 'Experiência cinematográfica' },
  { icon: '🎮', title: 'Sala de Jogos', desc: 'Diversão garantida' },
]

export default function Flashcards() {
  const [locationRevealed, setLocationRevealed] = useState(false)
  const [copied, setCopied] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const handleCopy = useCallback(async () => {
    try {
      await navigator?.clipboard?.writeText?.(ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const ta = document.createElement('textarea')
      ta.value = ADDRESS
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [])

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl sm:text-4xl font-bold mb-12 text-white"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          O que te espera <span className="text-neon-pink">🎉</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            onClick={() => setLocationRevealed(true)}
            className={`relative rounded-xl border border-neon-pink/20 bg-neon-card p-6 sm:p-8 cursor-pointer transition-all duration-500 ${
              locationRevealed
                ? 'box-neon-glow-strong scale-[1.02]'
                : 'hover:box-neon-glow hover:scale-[1.02]'
            }`}
          >
            {!locationRevealed ? (
              <div className="flex flex-col items-center justify-center min-h-[220px] gap-4">
                <div className="w-16 h-16 rounded-full bg-neon-pink/10 flex items-center justify-center text-3xl">
                  📍
                </div>
                <p className="text-xl font-semibold text-white/90">Onde vai ser?</p>
                <p className="text-sm text-white/50">Toque para descobrir</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="min-h-[220px] flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">📍</span>
                  <h3 className="text-xl font-bold text-neon-pink">Localização</h3>
                </div>
                <p className="text-white/90 text-base leading-relaxed mb-6">
                  {ADDRESS}
                </p>

                <button
                  onClick={(e: React.MouseEvent) => { e.stopPropagation(); handleCopy(); }}
                  className="mb-4 w-full py-2.5 rounded-lg border border-neon-pink/30 bg-neon-pink/10 text-neon-pink font-medium text-sm hover:bg-neon-pink/20 transition-colors flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copiado!</>
                  ) : (
                    <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg> Copiar Endereço</>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  {(transportLinks ?? []).map((link: any) => (
                    <a
                      key={link?.name ?? ''}
                      href={link?.url ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e: React.MouseEvent) => e.stopPropagation()}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-white/10 bg-white/5 text-white/80 text-sm font-medium transition-all duration-300 ${link?.color ?? ''}`}
                    >
                      {link?.icon}
                      <span>{link?.name ?? ''}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Attractions Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative rounded-xl border border-neon-purple/20 bg-neon-card p-6 sm:p-8 hover:box-neon-glow hover:scale-[1.02] transition-all duration-500"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">✨</span>
              <h3 className="text-xl font-bold text-neon-purple">Atrativos</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(attractions ?? []).map((item: any, i: number) => (
                <motion.div
                  key={item?.title ?? i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                  className="flex flex-col items-center text-center p-4 rounded-lg bg-white/5 border border-white/5 hover:border-neon-purple/30 hover:bg-neon-purple/5 transition-all duration-300"
                >
                  <span className="text-3xl mb-2">{item?.icon ?? ''}</span>
                  <p className="font-semibold text-white/90 text-sm">{item?.title ?? ''}</p>
                  <p className="text-xs text-white/50 mt-1">{item?.desc ?? ''}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
